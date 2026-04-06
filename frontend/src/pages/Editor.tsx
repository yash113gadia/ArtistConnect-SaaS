import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Play, Pause, SkipBack, SkipForward, ArrowLeft } from 'lucide-react';
import { useProjectStore } from '../store/projectStore';
import { useEditorStore } from '../store/editorStore';
import EditorCanvas from '../components/editor/EditorCanvas';
import Timeline from '../components/editor/Timeline';
import CaptionEditor from '../components/editor/CaptionEditor';
import ExportPanel from '../components/editor/ExportPanel';

export default function Editor() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { currentProject, fetchProject } = useProjectStore();
  const { isPlaying, currentTime, duration, setPlaying, setCurrentTime, addClip, reset } = useEditorStore();

  useEffect(() => {
    if (id) {
      fetchProject(id);
    }
    return () => reset();
  }, [id]);

  // Load project assets into editor
  useEffect(() => {
    if (!currentProject?.script) return;

    const clips = useEditorStore.getState().clips;
    if (clips.length > 0) return; // Already loaded

    let currentStartTime = 0;
    const scenes = currentProject.script.scenes;

    // Add video clips
    scenes.forEach((scene) => {
      const sceneDuration = scene.duration || 5;
      if (scene.videoUrl) {
        addClip({
          type: 'video',
          assetUrl: scene.videoUrl,
          startTime: currentStartTime,
          duration: sceneDuration,
          trackIndex: 0,
          position: { x: 0, y: 0 },
          size: { width: 1080, height: 1920 },
        });
      }

      // Add caption for narration
      addClip({
        type: 'caption',
        assetUrl: '',
        startTime: currentStartTime,
        duration: sceneDuration,
        trackIndex: 2,
        position: { x: 540, y: 1700 },
        size: { width: 900, height: 100 },
        text: scene.narration,
        style: {
          fontSize: 36,
          fontFamily: 'Inter',
          color: '#ffffff',
          backgroundColor: 'rgba(0,0,0,0.6)',
          textAlign: 'center',
          bold: true,
          italic: false,
        },
      });

      currentStartTime += sceneDuration;
    });

    // Add voiceover clip
    if (currentProject.voiceoverUrl) {
      addClip({
        type: 'voiceover',
        assetUrl: currentProject.voiceoverUrl,
        startTime: 0,
        duration: currentStartTime,
        trackIndex: 1,
        position: { x: 0, y: 0 },
        size: { width: 0, height: 0 },
      });
    }

    useEditorStore.getState().setDuration(currentStartTime);
  }, [currentProject]);

  // Playback timer
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      const time = useEditorStore.getState().currentTime;
      const dur = useEditorStore.getState().duration;
      if (time >= dur) {
        setPlaying(false);
        setCurrentTime(0);
      } else {
        setCurrentTime(time + 0.05);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [isPlaying]);

  if (!currentProject) return null;

  return (
    <div className="h-screen flex flex-col bg-secondary pt-16">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-surface">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/dashboard')} className="p-2 text-text-muted hover:text-white">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="font-semibold truncate max-w-xs">{currentProject.title}</h1>
        </div>

        {/* Playback controls */}
        <div className="flex items-center gap-2">
          <button onClick={() => setCurrentTime(0)} className="p-2 text-text-muted hover:text-white">
            <SkipBack className="w-4 h-4" />
          </button>
          <button
            onClick={() => setPlaying(!isPlaying)}
            className="p-3 bg-primary rounded-full hover:bg-primary-dark transition-colors"
          >
            {isPlaying ? <Pause className="w-5 h-5 text-white" /> : <Play className="w-5 h-5 text-white" />}
          </button>
          <button onClick={() => setCurrentTime(duration)} className="p-2 text-text-muted hover:text-white">
            <SkipForward className="w-4 h-4" />
          </button>
          <span className="text-sm text-text-secondary ml-2 tabular-nums">
            {currentTime.toFixed(1)}s / {duration.toFixed(1)}s
          </span>
        </div>

        <div className="w-20" />
      </div>

      {/* Main editor area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Canvas + sidebar */}
        <div className="flex-1 flex">
          {/* Canvas area */}
          <div className="flex-1 flex items-center justify-center p-4 bg-secondary">
            <EditorCanvas />
          </div>

          {/* Right sidebar */}
          <div className="w-72 border-l border-border bg-surface overflow-y-auto p-4 space-y-4">
            <CaptionEditor />
            <ExportPanel projectId={currentProject._id} />
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="h-56 flex-shrink-0">
        <Timeline />
      </div>
    </div>
  );
}
