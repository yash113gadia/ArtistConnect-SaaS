import { useState } from 'react';
import { Mic, Music, Play, Pause } from 'lucide-react';
import Button from '../common/Button';
import ProgressBar from '../common/ProgressBar';

interface StepAudioProps {
  voiceoverUrl?: string;
  isGenerating: boolean;
  progress: number;
  message: string;
  onGenerateVoiceover: (voiceId: string) => void;
  onSelectMusic: (trackId: string) => void;
  onNext: () => void;
  onBack: () => void;
}

const voiceOptions = [
  { id: 'default', name: 'Rachel', gender: 'female' as const, accent: 'American' },
  { id: 'male_1', name: 'Arnold', gender: 'male' as const, accent: 'American' },
  { id: 'female_1', name: 'Bella', gender: 'female' as const, accent: 'American' },
  { id: 'male_2', name: 'Antoni', gender: 'male' as const, accent: 'American' },
];

const musicOptions = [
  { id: 'upbeat_1', title: 'Energetic Vibes', mood: 'energetic' },
  { id: 'chill_1', title: 'Lo-Fi Chill', mood: 'chill' },
  { id: 'cinematic_1', title: 'Epic Journey', mood: 'dramatic' },
  { id: 'happy_1', title: 'Sunny Day', mood: 'happy' },
  { id: 'motivational_1', title: 'Rise Up', mood: 'motivational' },
  { id: 'none', title: 'No Music', mood: 'none' },
];

export default function StepAudio({ voiceoverUrl, isGenerating, progress, message, onGenerateVoiceover, onSelectMusic, onNext, onBack }: StepAudioProps) {
  const [selectedVoice, setSelectedVoice] = useState('default');
  const [selectedMusic, setSelectedMusic] = useState('upbeat_1');
  const [playingPreview, setPlayingPreview] = useState(false);

  const handleGenerateVoiceover = () => {
    onGenerateVoiceover(selectedVoice);
  };

  if (isGenerating) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="text-center py-12">
          <Mic className="w-12 h-12 text-primary mx-auto animate-pulse-slow" />
          <h3 className="text-xl font-semibold mt-4">Generating voiceover...</h3>
          <p className="text-text-muted mt-2">{message}</p>
          <div className="max-w-md mx-auto mt-6">
            <ProgressBar progress={progress} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold font-[family-name:var(--font-display)]">Audio</h2>
        <p className="text-text-muted mt-1">Select a voice and background music</p>
      </div>

      {/* Voice Selection */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Mic className="w-5 h-5 text-primary" />
          <h3 className="font-semibold">Voiceover</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {voiceOptions.map((voice) => (
            <button
              key={voice.id}
              onClick={() => setSelectedVoice(voice.id)}
              className={`p-4 rounded-xl border text-left transition-all ${
                selectedVoice === voice.id
                  ? 'border-primary bg-primary/10'
                  : 'border-border bg-surface-lighter hover:border-border-light'
              }`}
            >
              <div className="font-medium text-sm">{voice.name}</div>
              <div className="text-xs text-text-muted mt-1">{voice.gender} &middot; {voice.accent}</div>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 mt-4">
          <Button onClick={handleGenerateVoiceover}>
            Generate Voiceover
          </Button>
          {voiceoverUrl && (
            <div className="flex items-center gap-2 text-sm text-success">
              <button
                onClick={() => {
                  const audio = new Audio(voiceoverUrl);
                  if (playingPreview) {
                    audio.pause();
                  } else {
                    audio.play();
                  }
                  setPlayingPreview(!playingPreview);
                }}
                className="p-2 bg-success/10 rounded-lg hover:bg-success/20 transition-colors"
              >
                {playingPreview ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
              Voiceover ready
            </div>
          )}
        </div>
      </div>

      {/* Music Selection */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Music className="w-5 h-5 text-accent" />
          <h3 className="font-semibold">Background Music</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {musicOptions.map((track) => (
            <button
              key={track.id}
              onClick={() => { setSelectedMusic(track.id); onSelectMusic(track.id); }}
              className={`p-4 rounded-xl border text-left transition-all ${
                selectedMusic === track.id
                  ? 'border-accent bg-accent/10'
                  : 'border-border bg-surface-lighter hover:border-border-light'
              }`}
            >
              <div className="font-medium text-sm">{track.title}</div>
              <div className="text-xs text-text-muted mt-1 capitalize">{track.mood}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <Button variant="secondary" onClick={onBack}>Back</Button>
        <Button onClick={onNext} className="flex-1">
          Continue to Review
        </Button>
      </div>
    </div>
  );
}
