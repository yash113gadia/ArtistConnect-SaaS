import { useState, useEffect } from 'react';
import { Pencil, RefreshCw, Sparkles } from 'lucide-react';
import Button from '../common/Button';
import ProgressBar from '../common/ProgressBar';
import type { ProjectScript } from '../../types';

interface StepScriptProps {
  script: ProjectScript | undefined;
  isGenerating: boolean;
  progress: number;
  message: string;
  onGenerate: () => void;
  onUpdate: (script: ProjectScript) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function StepScript({ script, isGenerating, progress, message, onGenerate, onUpdate, onNext, onBack }: StepScriptProps) {
  const [editing, setEditing] = useState<number | null>(null);
  const [editText, setEditText] = useState('');

  useEffect(() => {
    if (!script) {
      onGenerate();
    }
  }, []);

  const handleEditScene = (index: number) => {
    if (!script) return;
    setEditing(index);
    setEditText(script.scenes[index].narration);
  };

  const handleSaveEdit = () => {
    if (!script || editing === null) return;
    const updatedScenes = [...script.scenes];
    updatedScenes[editing] = { ...updatedScenes[editing], narration: editText };
    onUpdate({ ...script, scenes: updatedScenes });
    setEditing(null);
  };

  if (isGenerating) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="text-center py-12">
          <Sparkles className="w-12 h-12 text-primary mx-auto animate-pulse-slow" />
          <h3 className="text-xl font-semibold mt-4">Generating your script...</h3>
          <p className="text-text-muted mt-2">{message}</p>
          <div className="max-w-md mx-auto mt-6">
            <ProgressBar progress={progress} />
          </div>
        </div>
      </div>
    );
  }

  if (!script) {
    return (
      <div className="text-center py-12">
        <p className="text-text-muted">No script generated yet</p>
        <Button onClick={onGenerate} className="mt-4">Generate Script</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-[family-name:var(--font-display)]">{script.title}</h2>
          <p className="text-text-muted mt-1">Review and edit your script</p>
        </div>
        <Button variant="secondary" icon={<RefreshCw className="w-4 h-4" />} onClick={onGenerate}>
          Regenerate
        </Button>
      </div>

      <div className="bg-surface-lighter border border-border rounded-xl p-4">
        <span className="text-xs text-primary font-medium">HOOK</span>
        <p className="mt-1">{script.hook}</p>
      </div>

      <div className="space-y-3">
        {script.scenes.map((scene, i) => (
          <div key={i} className="bg-surface-lighter border border-border rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-accent font-medium">SCENE {i + 1}</span>
              <button
                onClick={() => handleEditScene(i)}
                className="p-1 text-text-muted hover:text-primary transition-colors"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
            </div>
            {editing === i ? (
              <div className="space-y-2">
                <textarea
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  className="w-full h-20 bg-surface border border-border rounded-lg p-3 text-sm text-white resize-none focus:outline-none focus:border-primary"
                  autoFocus
                />
                <div className="flex gap-2">
                  <Button size="sm" onClick={handleSaveEdit}>Save</Button>
                  <Button size="sm" variant="ghost" onClick={() => setEditing(null)}>Cancel</Button>
                </div>
              </div>
            ) : (
              <>
                <p className="text-sm">{scene.narration}</p>
                <p className="text-xs text-text-muted mt-2 italic">Image: {scene.imagePrompt.slice(0, 80)}...</p>
              </>
            )}
          </div>
        ))}
      </div>

      <div className="bg-surface-lighter border border-border rounded-xl p-4">
        <span className="text-xs text-success font-medium">CTA</span>
        <p className="mt-1">{script.cta}</p>
      </div>

      <div className="flex gap-3">
        <Button variant="secondary" onClick={onBack}>Back</Button>
        <Button onClick={onNext} className="flex-1">Continue to Image Generation</Button>
      </div>
    </div>
  );
}
