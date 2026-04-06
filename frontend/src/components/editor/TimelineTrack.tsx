import { useEditorStore } from '../../store/editorStore';
import type { EditorClip } from '../../types';

interface TimelineTrackProps {
  trackIndex: number;
  clips: EditorClip[];
  pixelsPerSecond: number;
  totalWidth: number;
}

const clipColors: Record<string, string> = {
  video: 'bg-primary/30 border-primary/50',
  image: 'bg-accent/30 border-accent/50',
  audio: 'bg-success/30 border-success/50',
  voiceover: 'bg-warning/30 border-warning/50',
  caption: 'bg-blue-500/30 border-blue-500/50',
};

export default function TimelineTrack({ clips, pixelsPerSecond, totalWidth }: TimelineTrackProps) {
  const { selectedClipId, selectClip } = useEditorStore();

  return (
    <div
      className="h-12 border-b border-border relative"
      style={{ width: totalWidth }}
    >
      {clips.map((clip) => {
        const left = clip.startTime * pixelsPerSecond;
        const width = clip.duration * pixelsPerSecond;
        const isSelected = selectedClipId === clip.id;

        return (
          <div
            key={clip.id}
            className={`absolute top-1 bottom-1 rounded-md border cursor-pointer transition-colors ${clipColors[clip.type] || 'bg-surface-lighter border-border'} ${isSelected ? 'ring-2 ring-primary' : ''}`}
            style={{ left, width: Math.max(width, 20) }}
            onClick={(e) => {
              e.stopPropagation();
              selectClip(clip.id);
            }}
          >
            <div className="px-2 py-1 text-[10px] text-white truncate">
              {clip.text || clip.type}
            </div>
          </div>
        );
      })}
    </div>
  );
}
