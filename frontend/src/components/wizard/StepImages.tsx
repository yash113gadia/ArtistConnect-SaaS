import { useEffect } from 'react';
import { ImageIcon, RefreshCw, Sparkles } from 'lucide-react';
import Button from '../common/Button';
import ProgressBar from '../common/ProgressBar';
import type { Scene } from '../../types';

interface StepImagesProps {
  scenes: Scene[];
  isGenerating: boolean;
  progress: number;
  message: string;
  onGenerate: () => void;
  onNext: () => void;
  onBack: () => void;
}

export default function StepImages({ scenes, isGenerating, progress, message, onGenerate, onNext, onBack }: StepImagesProps) {
  const hasImages = scenes.some((s) => s.imageUrl);

  useEffect(() => {
    if (!hasImages) {
      onGenerate();
    }
  }, []);

  if (isGenerating) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="text-center py-12">
          <ImageIcon className="w-12 h-12 text-accent mx-auto animate-pulse-slow" />
          <h3 className="text-xl font-semibold mt-4">Generating images...</h3>
          <p className="text-text-muted mt-2">{message}</p>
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
          <h2 className="text-2xl font-bold font-[family-name:var(--font-display)]">Scene Images</h2>
          <p className="text-text-muted mt-1">Review the generated images for each scene</p>
        </div>
        <Button variant="secondary" icon={<RefreshCw className="w-4 h-4" />} onClick={onGenerate}>
          Regenerate All
        </Button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {scenes.map((scene, i) => (
          <div key={i} className="group relative rounded-xl overflow-hidden border border-border bg-surface-lighter">
            {scene.imageUrl ? (
              <img src={scene.imageUrl} alt={`Scene ${i + 1}`} className="w-full aspect-[9/16] object-cover" />
            ) : (
              <div className="w-full aspect-[9/16] flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-text-muted" />
              </div>
            )}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3">
              <span className="text-xs font-medium text-white">Scene {i + 1}</span>
              <p className="text-xs text-white/70 mt-0.5 line-clamp-2">{scene.narration}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-3">
        <Button variant="secondary" onClick={onBack}>Back</Button>
        <Button onClick={onNext} disabled={!hasImages} className="flex-1">
          Continue to Video Generation
        </Button>
      </div>
    </div>
  );
}
