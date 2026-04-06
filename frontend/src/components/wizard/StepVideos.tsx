import { useEffect } from 'react';
import { Film, RefreshCw, Sparkles } from 'lucide-react';
import Button from '../common/Button';
import ProgressBar from '../common/ProgressBar';
import type { Scene } from '../../types';

interface StepVideosProps {
  scenes: Scene[];
  isGenerating: boolean;
  progress: number;
  message: string;
  onGenerate: () => void;
  onNext: () => void;
  onBack: () => void;
}

export default function StepVideos({ scenes, isGenerating, progress, message, onGenerate, onNext, onBack }: StepVideosProps) {
  const hasVideos = scenes.some((s) => s.videoUrl);

  useEffect(() => {
    if (!hasVideos) {
      onGenerate();
    }
  }, []);

  if (isGenerating) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="text-center py-12">
          <Film className="w-12 h-12 text-warning mx-auto animate-pulse-slow" />
          <h3 className="text-xl font-semibold mt-4">Generating video clips...</h3>
          <p className="text-text-muted mt-2">{message}</p>
          <p className="text-xs text-text-muted mt-1">This may take several minutes per scene</p>
          <div className="max-w-md mx-auto mt-6">
            <ProgressBar progress={progress} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-[family-name:var(--font-display)]">Video Clips</h2>
          <p className="text-text-muted mt-1">Preview the generated video clips</p>
        </div>
        <Button variant="secondary" icon={<RefreshCw className="w-4 h-4" />} onClick={onGenerate}>
          Regenerate All
        </Button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {scenes.map((scene, i) => (
          <div key={i} className="relative rounded-xl overflow-hidden border border-border bg-surface-lighter">
            {scene.videoUrl ? (
              <video
                src={scene.videoUrl}
                className="w-full aspect-[9/16] object-cover"
                controls
                muted
                loop
                playsInline
              />
            ) : (
              <div className="w-full aspect-[9/16] flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-text-muted" />
              </div>
            )}
            <div className="p-3 border-t border-border">
              <span className="text-xs font-medium">Scene {i + 1}</span>
              <p className="text-xs text-text-muted mt-0.5 line-clamp-2">{scene.narration}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-3">
        <Button variant="secondary" onClick={onBack}>Back</Button>
        <Button onClick={onNext} disabled={!hasVideos} className="flex-1">
          Continue to Audio
        </Button>
      </div>
    </div>
  );
}
