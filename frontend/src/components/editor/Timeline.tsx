import { useRef } from 'react';
import { useEditorStore } from '../../store/editorStore';
import TimelineTrack from './TimelineTrack';

export default function Timeline() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { clips, currentTime, duration, zoom, setCurrentTime, setZoom } = useEditorStore();

  const pixelsPerSecond = 50 * zoom;
  const totalWidth = duration * pixelsPerSecond;

  // Group clips by track
  const tracks: Record<number, typeof clips> = {};
  clips.forEach((clip) => {
    if (!tracks[clip.trackIndex]) {
      tracks[clip.trackIndex] = [];
    }
    tracks[clip.trackIndex].push(clip);
  });

  const trackLabels = ['Video', 'Audio', 'Captions'];
  const trackCount = Math.max(3, Math.max(...Object.keys(tracks).map(Number)) + 1);

  const handleTimelineClick = (e: React.MouseEvent) => {
    if (!timelineRef.current) return;
    const rect = timelineRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left + timelineRef.current.scrollLeft;
    const time = x / pixelsPerSecond;
    setCurrentTime(Math.max(0, Math.min(duration, time)));
  };

  return (
    <div className="bg-surface border-t border-border">
      {/* Zoom controls */}
      <div className="flex items-center gap-3 px-4 py-2 border-b border-border">
        <span className="text-xs text-text-muted">Zoom:</span>
        <input
          type="range"
          min="0.2"
          max="3"
          step="0.1"
          value={zoom}
          onChange={(e) => setZoom(Number(e.target.value))}
          className="w-24 accent-primary"
        />
        <span className="text-xs text-text-secondary">{Math.round(zoom * 100)}%</span>
        <span className="ml-auto text-xs text-text-muted">
          {currentTime.toFixed(1)}s / {duration.toFixed(1)}s
        </span>
      </div>

      <div className="flex">
        {/* Track labels */}
        <div className="flex-shrink-0 w-24 border-r border-border">
          {/* Time ruler header */}
          <div className="h-6 border-b border-border" />
          {Array.from({ length: trackCount }).map((_, i) => (
            <div key={i} className="h-12 flex items-center px-3 border-b border-border">
              <span className="text-xs text-text-muted">{trackLabels[i] || `Track ${i + 1}`}</span>
            </div>
          ))}
        </div>

        {/* Timeline area */}
        <div
          ref={timelineRef}
          className="flex-1 overflow-x-auto overflow-y-hidden relative"
          onClick={handleTimelineClick}
        >
          {/* Time ruler */}
          <div className="h-6 border-b border-border relative" style={{ width: totalWidth }}>
            {Array.from({ length: Math.ceil(duration) }).map((_, i) => (
              <div
                key={i}
                className="absolute top-0 h-full border-l border-border-light text-[10px] text-text-muted pl-1"
                style={{ left: i * pixelsPerSecond }}
              >
                {i}s
              </div>
            ))}
          </div>

          {/* Tracks */}
          {Array.from({ length: trackCount }).map((_, trackIdx) => (
            <TimelineTrack
              key={trackIdx}
              trackIndex={trackIdx}
              clips={tracks[trackIdx] || []}
              pixelsPerSecond={pixelsPerSecond}
              totalWidth={totalWidth}
            />
          ))}

          {/* Playhead */}
          <div
            className="absolute top-0 bottom-0 w-0.5 bg-primary z-20 pointer-events-none"
            style={{ left: currentTime * pixelsPerSecond }}
          >
            <div className="w-3 h-3 bg-primary rounded-full -translate-x-1/2" />
          </div>
        </div>
      </div>
    </div>
  );
}
