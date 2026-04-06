import { useState } from 'react';
import { Download, Loader2, CheckCircle } from 'lucide-react';
import { useEditorStore } from '../../store/editorStore';
import { projectsService } from '../../services/projects';
import Button from '../common/Button';
import ProgressBar from '../common/ProgressBar';

interface ExportPanelProps {
  projectId: string;
}

export default function ExportPanel({ projectId }: ExportPanelProps) {
  const { clips } = useEditorStore();
  const [exporting, setExporting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [exportUrl, setExportUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleExport = async () => {
    setExporting(true);
    setProgress(0);
    setError(null);

    try {
      // Subscribe to SSE for progress
      const unsubscribe = projectsService.subscribeToProgress(projectId, (data) => {
        if (data.step === 'export') {
          setProgress(data.progress);
          if (data.error) {
            setError(data.error);
          }
        }
      });

      const videoClips = clips
        .filter((c) => c.type === 'video')
        .sort((a, b) => a.startTime - b.startTime)
        .map((c) => ({
          url: c.assetUrl,
          startTime: c.startTime,
          duration: c.duration,
        }));

      const captions = clips
        .filter((c) => c.type === 'caption')
        .map((c) => ({
          text: c.text || '',
          startTime: c.startTime,
          duration: c.duration,
          style: {
            fontSize: c.style?.fontSize || 48,
            color: c.style?.color || '#ffffff',
            x: c.position.x,
            y: c.position.y,
          },
        }));

      const url = await projectsService.exportVideo(projectId, { clips: videoClips, captions });
      setExportUrl(url);
      unsubscribe();
    } catch (err: any) {
      setError(err.message || 'Export failed');
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="bg-surface border border-border rounded-xl p-4 space-y-4">
      <h3 className="font-medium text-sm">Export Video</h3>

      {exporting && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm text-text-secondary">
            <Loader2 className="w-4 h-4 animate-spin text-primary" />
            Exporting video...
          </div>
          <ProgressBar progress={progress} message={`${progress}%`} />
        </div>
      )}

      {error && (
        <div className="text-sm text-danger bg-danger/10 border border-danger/20 rounded-lg px-3 py-2">
          {error}
        </div>
      )}

      {exportUrl && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm text-success">
            <CheckCircle className="w-4 h-4" />
            Export complete!
          </div>
          <a
            href={exportUrl}
            download
            className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-success hover:bg-success/90 text-white rounded-lg transition-colors font-medium"
          >
            <Download className="w-5 h-5" />
            Download Video
          </a>
        </div>
      )}

      {!exporting && !exportUrl && (
        <Button
          onClick={handleExport}
          icon={<Download className="w-4 h-4" />}
          className="w-full"
          disabled={clips.filter((c) => c.type === 'video').length === 0}
        >
          Export Video (1080x1920)
        </Button>
      )}
    </div>
  );
}
