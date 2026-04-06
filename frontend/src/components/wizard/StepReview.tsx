import { Video, FileText, ImageIcon, Mic, Music } from 'lucide-react';
import Button from '../common/Button';
import type { Project } from '../../types';

interface StepReviewProps {
  project: Project;
  onOpenEditor: () => void;
  onBack: () => void;
}

export default function StepReview({ project, onOpenEditor, onBack }: StepReviewProps) {
  const scenes = project.script?.scenes || [];
  const completedSteps = [
    { icon: FileText, label: 'Script', done: !!project.script },
    { icon: ImageIcon, label: 'Images', done: scenes.some((s) => s.imageUrl) },
    { icon: Video, label: 'Videos', done: scenes.some((s) => s.videoUrl) },
    { icon: Mic, label: 'Voiceover', done: !!project.voiceoverUrl },
    { icon: Music, label: 'Music', done: !!project.musicTrackId },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold font-[family-name:var(--font-display)]">Review</h2>
        <p className="text-text-muted mt-1">Everything looks good! Open the editor to finalize your video.</p>
      </div>

      {/* Status checklist */}
      <div className="bg-surface-lighter border border-border rounded-xl p-6 space-y-4">
        {completedSteps.map(({ icon: Icon, label, done }) => (
          <div key={label} className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${done ? 'bg-success/20' : 'bg-surface'}`}>
              <Icon className={`w-4 h-4 ${done ? 'text-success' : 'text-text-muted'}`} />
            </div>
            <span className={done ? 'text-white' : 'text-text-muted'}>{label}</span>
            <span className={`ml-auto text-xs ${done ? 'text-success' : 'text-text-muted'}`}>
              {done ? 'Complete' : 'Skipped'}
            </span>
          </div>
        ))}
      </div>

      {/* Preview grid */}
      {scenes.length > 0 && (
        <div>
          <h3 className="text-sm font-medium text-text-secondary mb-3">Scene Preview</h3>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {scenes.map((scene, i) => (
              <div key={i} className="flex-shrink-0 w-24 rounded-lg overflow-hidden border border-border">
                {scene.videoUrl ? (
                  <video src={scene.videoUrl} className="w-full aspect-[9/16] object-cover" muted />
                ) : scene.imageUrl ? (
                  <img src={scene.imageUrl} alt="" className="w-full aspect-[9/16] object-cover" />
                ) : (
                  <div className="w-full aspect-[9/16] bg-surface flex items-center justify-center">
                    <span className="text-xs text-text-muted">{i + 1}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex gap-3">
        <Button variant="secondary" onClick={onBack}>Back</Button>
        <Button onClick={onOpenEditor} className="flex-1" size="lg">
          Open in Editor
        </Button>
      </div>
    </div>
  );
}
