import axios from 'axios';
import { uploadBuffer } from '../storage/s3';

const REPLICATE_API_TOKEN = process.env.REPLICATE_API_TOKEN;
const REPLICATE_API_URL = 'https://api.replicate.com/v1/predictions';

interface Scene {
  index: number;
  narration: string;
  imagePrompt: string;
  imageUrl?: string;
  videoUrl?: string;
  duration?: number;
}

async function createPrediction(imageUrl: string): Promise<string> {
  const response = await axios.post(
    REPLICATE_API_URL,
    {
      version: '3f0457e4619daac51203dedb472816fd4af51f3149fa7a9e0b5ffcf1b8172438',
      input: {
        input_image: imageUrl,
        motion_bucket_id: 40,
        fps: 12,
        cond_aug: 0.02,
      },
    },
    {
      headers: {
        Authorization: `Token ${REPLICATE_API_TOKEN}`,
        'Content-Type': 'application/json',
      },
    }
  );

  return response.data.id;
}

async function waitForPrediction(predictionId: string): Promise<string> {
  const maxAttempts = 60; // 10 minutes max
  let attempts = 0;

  while (attempts < maxAttempts) {
    const response = await axios.get(`${REPLICATE_API_URL}/${predictionId}`, {
      headers: { Authorization: `Token ${REPLICATE_API_TOKEN}` },
    });

    const { status, output, error } = response.data;

    if (status === 'succeeded') {
      // output can be a string URL or an array
      return Array.isArray(output) ? output[0] : output;
    }

    if (status === 'failed') {
      throw new Error(`Video generation failed: ${error || 'Unknown error'}`);
    }

    await new Promise((resolve) => setTimeout(resolve, 10000)); // Poll every 10s
    attempts++;
  }

  throw new Error('Video generation timed out');
}

export async function generateVideos(
  scenes: Scene[],
  projectId: string,
  onProgress: (progress: number, message: string) => void
): Promise<Scene[]> {
  const results: Scene[] = [];
  const total = scenes.length;

  for (let i = 0; i < scenes.length; i++) {
    const scene = scenes[i];

    if (!scene.imageUrl) {
      results.push(scene);
      continue;
    }

    onProgress(Math.round(((i + 0.2) / total) * 90) + 5, `Generating video clip ${i + 1}/${total}...`);

    try {
      const predictionId = await createPrediction(scene.imageUrl);

      onProgress(
        Math.round(((i + 0.5) / total) * 90) + 5,
        `Processing video clip ${i + 1}/${total} (this may take a few minutes)...`
      );

      const videoUrl = await waitForPrediction(predictionId);

      // Download and upload to S3
      const videoResponse = await axios.get(videoUrl, { responseType: 'arraybuffer' });
      const buffer = Buffer.from(videoResponse.data);
      const s3Url = await uploadBuffer(buffer, `projects/${projectId}/videos/scene_${i}.mp4`, 'video/mp4');

      results.push({ ...scene, videoUrl: s3Url });
    } catch (error: any) {
      console.error(`Failed to generate video for scene ${i}:`, error.message);
      results.push({ ...scene, videoUrl: undefined });
    }
  }

  return results;
}
