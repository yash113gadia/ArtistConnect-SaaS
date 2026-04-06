import { useState } from 'react';
import { Type, Plus } from 'lucide-react';
import { useEditorStore } from '../../store/editorStore';
import Button from '../common/Button';

export default function CaptionEditor() {
  const { clips, selectedClipId, currentTime, addCaption, updateClip, removeClip } = useEditorStore();
  const [newText, setNewText] = useState('');

  const selectedClip = clips.find((c) => c.id === selectedClipId);
  const isCaption = selectedClip?.type === 'caption';

  const handleAddCaption = () => {
    if (!newText.trim()) return;
    addCaption(newText.trim(), currentTime, 3);
    setNewText('');
  };

  return (
    <div className="bg-surface border border-border rounded-xl p-4 space-y-4">
      <div className="flex items-center gap-2">
        <Type className="w-4 h-4 text-primary" />
        <h3 className="font-medium text-sm">Captions</h3>
      </div>

      {/* Add new caption */}
      <div className="flex gap-2">
        <input
          type="text"
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
          placeholder="Enter caption text..."
          className="flex-1 bg-surface-lighter border border-border rounded-lg px-3 py-2 text-sm text-white placeholder-text-muted focus:outline-none focus:border-primary"
          onKeyDown={(e) => e.key === 'Enter' && handleAddCaption()}
        />
        <Button size="sm" icon={<Plus className="w-4 h-4" />} onClick={handleAddCaption}>
          Add
        </Button>
      </div>

      {/* Edit selected caption */}
      {isCaption && selectedClip && (
        <div className="bg-surface-lighter rounded-lg p-3 space-y-3">
          <div className="text-xs text-text-muted">Selected Caption</div>
          <input
            type="text"
            value={selectedClip.text || ''}
            onChange={(e) => updateClip(selectedClip.id, { text: e.target.value })}
            className="w-full bg-surface border border-border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-primary"
          />

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-xs text-text-muted">Font Size</label>
              <input
                type="number"
                value={selectedClip.style?.fontSize || 48}
                onChange={(e) =>
                  updateClip(selectedClip.id, {
                    style: { ...selectedClip.style!, fontSize: Number(e.target.value) },
                  })
                }
                className="w-full bg-surface border border-border rounded px-2 py-1 text-sm text-white"
              />
            </div>
            <div>
              <label className="text-xs text-text-muted">Color</label>
              <input
                type="color"
                value={selectedClip.style?.color || '#ffffff'}
                onChange={(e) =>
                  updateClip(selectedClip.id, {
                    style: { ...selectedClip.style!, color: e.target.value },
                  })
                }
                className="w-full h-8 bg-surface border border-border rounded cursor-pointer"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-xs text-text-muted">Start (s)</label>
              <input
                type="number"
                step="0.1"
                value={selectedClip.startTime}
                onChange={(e) => updateClip(selectedClip.id, { startTime: Number(e.target.value) })}
                className="w-full bg-surface border border-border rounded px-2 py-1 text-sm text-white"
              />
            </div>
            <div>
              <label className="text-xs text-text-muted">Duration (s)</label>
              <input
                type="number"
                step="0.1"
                value={selectedClip.duration}
                onChange={(e) => updateClip(selectedClip.id, { duration: Number(e.target.value) })}
                className="w-full bg-surface border border-border rounded px-2 py-1 text-sm text-white"
              />
            </div>
          </div>

          <Button size="sm" variant="danger" onClick={() => removeClip(selectedClip.id)}>
            Delete Caption
          </Button>
        </div>
      )}

      {/* List all captions */}
      <div className="space-y-1 max-h-40 overflow-y-auto">
        {clips
          .filter((c) => c.type === 'caption')
          .sort((a, b) => a.startTime - b.startTime)
          .map((clip) => (
            <button
              key={clip.id}
              onClick={() => useEditorStore.getState().selectClip(clip.id)}
              className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors ${
                selectedClipId === clip.id ? 'bg-primary/10 border border-primary/30' : 'bg-surface-lighter hover:bg-border/30'
              }`}
            >
              <div className="truncate">{clip.text}</div>
              <div className="text-text-muted mt-0.5">
                {clip.startTime.toFixed(1)}s - {(clip.startTime + clip.duration).toFixed(1)}s
              </div>
            </button>
          ))}
      </div>
    </div>
  );
}
