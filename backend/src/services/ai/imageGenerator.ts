import OpenAI from 'openai';
import { uploadBuffer } from '../storage/s3';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

interface Scene {
  index: number;
  narration: string;
  imagePrompt: string;
  imageUrl?: string;
  videoUrl?: string;
  duration?: number;
}

export async function generateImages(
  scenes: Scene[],
  projectId: string,
  onProgress: (progress: number, message: string) => void
): Promise<Scene[]> {
  const results: Scene[] = [];
  const total = scenes.length;

  for (let i = 0; i < scenes.length; i++) {
    const scene = scenes[i];
    onProgress(Math.round(((i + 0.5) / total) * 90) + 5, `Generating image ${i + 1}/${total}...`);

    try {
      const response = await openai.images.generate({
        model: 'dall-e-3',
        prompt: `${scene.imagePrompt}. Vertical portrait format 9:16, cinematic quality, vibrant colors.`,
        n: 1,
        size: '1024x1792',
        quality: 'standard',
      });

      const imageUrl = response.data[0]?.url;
      if (!imageUrl) {
        throw new Error(`No image generated for scene ${i}`);
      }

      // Download and upload to S3
      const imageResponse = await fetch(imageUrl);
      const buffer = Buffer.from(await imageResponse.arrayBuffer());
      const s3Url = await uploadBuffer(buffer, `projects/${projectId}/images/scene_${i}.png`, 'image/png');

      results.push({ ...scene, imageUrl: s3Url });
    } catch (error: any) {
      console.error(`Failed to generate image for scene ${i}:`, error.message);
      results.push({ ...scene, imageUrl: undefined });
    }
  }

  return results;
}

export async function regenerateImage(
  scene: Scene,
  projectId: string
): Promise<string> {
  const response = await openai.images.generate({
    model: 'dall-e-3',
    prompt: `${scene.imagePrompt}. Vertical portrait format 9:16, cinematic quality, vibrant colors.`,
    n: 1,
    size: '1024x1792',
    quality: 'standard',
  });

  const imageUrl = response.data[0]?.url;
  if (!imageUrl) {
    throw new Error('No image generated');
  }

  const imageResponse = await fetch(imageUrl);
  const buffer = Buffer.from(await imageResponse.arrayBuffer());
  return uploadBuffer(buffer, `projects/${projectId}/images/scene_${scene.index}_v${Date.now()}.png`, 'image/png');
}
