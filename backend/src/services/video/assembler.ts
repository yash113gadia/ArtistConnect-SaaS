import ffmpeg from 'fluent-ffmpeg';
import path from 'path';
import fs from 'fs';
import os from 'os';
import { v4 as uuidv4 } from 'uuid';
import axios from 'axios';
import { uploadBuffer } from '../storage/s3';

interface ExportOptions {
  projectId: string;
  clips: {
    url: string;
    startTime: number;
    duration: number;
  }[];
  voiceoverUrl?: string;
  musicUrl?: string;
  musicVolume?: number;
  resolution: { width: number; height: number };
  captions?: {
    text: string;
    startTime: number;
    duration: number;
    style: {
      fontSize: number;
      color: string;
      x: number;
      y: number;
    };
  }[];
}

async function downloadFile(url: string, outputPath: string): Promise<void> {
  const response = await axios.get(url, { responseType: 'stream' });
  const writer = fs.createWriteStream(outputPath);
  response.data.pipe(writer);
  return new Promise((resolve, reject) => {
    writer.on('finish', resolve);
    writer.on('error', reject);
  });
}

export async function assembleVideo(
  options: ExportOptions,
  onProgress?: (percent: number) => void
): Promise<string> {
  const tmpDir = path.join(os.tmpdir(), `qlaa-export-${uuidv4()}`);
  fs.mkdirSync(tmpDir, { recursive: true });

  try {
    // Download all clips
    const clipPaths: string[] = [];
    for (let i = 0; i < options.clips.length; i++) {
      const clipPath = path.join(tmpDir, `clip_${i}.mp4`);
      await downloadFile(options.clips[i].url, clipPath);
      clipPaths.push(clipPath);
    }

    // Download voiceover if provided
    let voiceoverPath: string | undefined;
    if (options.voiceoverUrl) {
      voiceoverPath = path.join(tmpDir, 'voiceover.mp3');
      await downloadFile(options.voiceoverUrl, voiceoverPath);
    }

    // Download music if provided
    let musicPath: string | undefined;
    if (options.musicUrl) {
      musicPath = path.join(tmpDir, 'music.mp3');
      await downloadFile(options.musicUrl, musicPath);
    }

    // Step 1: Trim and scale each clip to target resolution
    const processedClips: string[] = [];
    for (let i = 0; i < clipPaths.length; i++) {
      const outputPath = path.join(tmpDir, `processed_${i}.mp4`);
      await new Promise<void>((resolve, reject) => {
        ffmpeg(clipPaths[i])
          .duration(options.clips[i].duration)
          .videoFilters([
            `scale=${options.resolution.width}:${options.resolution.height}:force_original_aspect_ratio=decrease`,
            `pad=${options.resolution.width}:${options.resolution.height}:(ow-iw)/2:(oh-ih)/2`,
            'fps=24',
          ])
          .outputOptions(['-c:v libx264', '-preset fast', '-crf 18', '-an'])
          .output(outputPath)
          .on('end', () => resolve())
          .on('error', reject)
          .run();
      });
      processedClips.push(outputPath);

      if (onProgress) {
        onProgress(Math.round(((i + 1) / clipPaths.length) * 40));
      }
    }

    // Step 2: Concatenate all clips
    const concatListPath = path.join(tmpDir, 'concat_list.txt');
    const concatContent = processedClips.map((p) => `file '${p}'`).join('\n');
    fs.writeFileSync(concatListPath, concatContent);

    const concatenatedPath = path.join(tmpDir, 'concatenated.mp4');
    await new Promise<void>((resolve, reject) => {
      ffmpeg()
        .input(concatListPath)
        .inputOptions(['-f concat', '-safe 0'])
        .outputOptions(['-c copy'])
        .output(concatenatedPath)
        .on('end', () => resolve())
        .on('error', reject)
        .run();
    });

    if (onProgress) onProgress(60);

    // Step 3: Mix audio tracks
    let finalPath = concatenatedPath;

    if (voiceoverPath || musicPath) {
      const withAudioPath = path.join(tmpDir, 'final.mp4');
      const cmd = ffmpeg().input(concatenatedPath);

      const filterParts: string[] = [];
      let audioInputs = 0;

      if (voiceoverPath) {
        cmd.input(voiceoverPath);
        audioInputs++;
        filterParts.push(`[${audioInputs}:a]volume=1.0[voice]`);
      }

      if (musicPath) {
        cmd.input(musicPath);
        audioInputs++;
        const vol = options.musicVolume ?? 0.3;
        filterParts.push(`[${audioInputs}:a]volume=${vol}[music]`);
      }

      if (voiceoverPath && musicPath) {
        filterParts.push('[voice][music]amix=inputs=2:duration=shortest[aout]');
      } else if (voiceoverPath) {
        filterParts.push('[voice]anull[aout]');
      } else {
        filterParts.push('[music]anull[aout]');
      }

      await new Promise<void>((resolve, reject) => {
        cmd
          .complexFilter(filterParts.join(';'))
          .outputOptions(['-map 0:v', '-map [aout]', '-c:v copy', '-c:a aac', '-b:a 192k', '-shortest'])
          .output(withAudioPath)
          .on('end', () => resolve())
          .on('error', reject)
          .run();
      });

      finalPath = withAudioPath;
    }

    if (onProgress) onProgress(85);

    // Step 4: Upload to S3
    const finalBuffer = fs.readFileSync(finalPath);
    const s3Url = await uploadBuffer(
      finalBuffer,
      `projects/${options.projectId}/exports/final_${Date.now()}.mp4`,
      'video/mp4'
    );

    if (onProgress) onProgress(100);

    return s3Url;
  } finally {
    // Cleanup temp directory
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}
