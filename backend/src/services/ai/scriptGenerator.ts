import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

interface Scene {
  index: number;
  narration: string;
  imagePrompt: string;
  imageUrl?: string;
  videoUrl?: string;
  duration?: number;
}

interface Script {
  title: string;
  hook: string;
  scenes: Scene[];
  cta: string;
}

export async function generateScript(topic: string, platform: 'reels' | 'shorts'): Promise<Script> {
  const platformLabel = platform === 'reels' ? 'Instagram Reels' : 'YouTube Shorts';
  const duration = platform === 'reels' ? '30-60 seconds' : '30-60 seconds';

  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      {
        role: 'system',
        content: `You are an expert short-form video scriptwriter for ${platformLabel}.
Create engaging, viral-style video scripts that are ${duration} long.
Each script should have 5-7 scenes with narration and detailed image prompts.

IMPORTANT: Return ONLY valid JSON matching this exact structure:
{
  "title": "catchy video title",
  "hook": "attention-grabbing opening line",
  "scenes": [
    {
      "index": 0,
      "narration": "what the narrator says during this scene",
      "imagePrompt": "detailed prompt for DALL-E to generate a scene image, cinematic style, 9:16 aspect ratio",
      "duration": 5
    }
  ],
  "cta": "call to action at the end"
}

Make the image prompts highly detailed and visual. Include art style, lighting, composition, and mood.
All images should be designed for vertical video (9:16 portrait).
Each scene should be 4-8 seconds.`,
      },
      {
        role: 'user',
        content: `Create a ${platformLabel} video script about: ${topic}`,
      },
    ],
    temperature: 0.8,
    response_format: { type: 'json_object' },
  });

  const content = response.choices[0]?.message?.content;
  if (!content) {
    throw new Error('No response from OpenAI');
  }

  const script: Script = JSON.parse(content);

  // Validate and ensure scene indices are sequential
  script.scenes = script.scenes.map((scene, i) => ({
    ...scene,
    index: i,
    duration: scene.duration || 5,
  }));

  return script;
}
