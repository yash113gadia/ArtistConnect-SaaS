import { useNavigate } from 'react-router-dom';
import { Zap, Wand2 } from 'lucide-react';

export default function QuickActions() {
  const navigate = useNavigate();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <button
        onClick={() => navigate('/projects/new?mode=quick')}
        className="group flex items-center gap-4 p-6 bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 rounded-xl hover:border-primary/50 transition-all"
      >
        <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
          <Zap className="w-6 h-6 text-primary" />
        </div>
        <div className="text-left">
          <h3 className="font-semibold">Quick Generate</h3>
          <p className="text-sm text-text-muted">Enter topic, get video automatically</p>
        </div>
      </button>

      <button
        onClick={() => navigate('/projects/new?mode=advanced')}
        className="group flex items-center gap-4 p-6 bg-surface border border-border rounded-xl hover:border-primary/50 transition-all"
      >
        <div className="w-12 h-12 bg-surface-lighter rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
          <Wand2 className="w-6 h-6 text-accent" />
        </div>
        <div className="text-left">
          <h3 className="font-semibold">Advanced Mode</h3>
          <p className="text-sm text-text-muted">Step-by-step with full control</p>
        </div>
      </button>
    </div>
  );
}
