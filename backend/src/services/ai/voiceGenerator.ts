import axios from 'axios';
import { uploadBuffer } from '../storage/s3';

const ELEVENLABS_API_KEY = process.env.ELEVENLABS_API_KEY;
const ELEVENLABS_API_URL = 'https://api.elevenlabs.io/v1';

// Default voice IDs from ElevenLabs
const VOICE_MAP: Record<string, string> = {
  default: '21m00Tcm4TlvDq8ikWAM',  // Rachel
  male_1: 'VR6AewLTigWG4xSOukaG',   // Arnold
  female_1: 'EXAVITQu4vr4xnSDxMaL',  // Bella
  male_2: 'ErXwobaYiN019PkySvjV',     // Antoni
  female_2: 'MF3mGyEYCl7XYWbV9V6O',   // Elli
};

export async function generateVoiceover(
  text: string,
  voiceId: string,
  projectId: string
): Promise<string> {
  const resolvedVoiceId = VOICE_MAP[voiceId] || voiceId;

  const response = await axios.post(
    `${ELEVENLABS_API_URL}/text-to-speech/${resolvedVoiceId}`,
    {
      text,
      model_id: 'eleven_monolingual_v1',
      voice_settings: {
        stability: 0.5,
        similarity_boost: 0.75,
      },
    },
    {
      headers: {
        'xi-api-key': ELEVENLABS_API_KEY,
        'Content-Type': 'application/json',
      },
      responseType: 'arraybuffer',
    }
  );

  const buffer = Buffer.from(response.data);
  const s3Url = await uploadBuffer(
    buffer,
    `projects/${projectId}/audio/voiceover_${Date.now()}.mp3`,
    'audio/mpeg'
  );

  return s3Url;
}

export async function getAvailableVoices() {
  const response = await axios.get(`${ELEVENLABS_API_URL}/voices`, {
    headers: { 'xi-api-key': ELEVENLABS_API_KEY },
  });

  return response.data.voices.map((voice: any) => ({
    id: voice.voice_id,
    name: voice.name,
    gender: voice.labels?.gender || 'unknown',
    accent: voice.labels?.accent || 'unknown',
    previewUrl: voice.preview_url,
    provider: 'elevenlabs',
  }));
}
