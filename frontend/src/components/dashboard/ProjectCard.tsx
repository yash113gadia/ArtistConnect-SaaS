import { useNavigate } from 'react-router-dom';
import { Video, Clock, Trash2, MoreVertical } from 'lucide-react';
import type { Project } from '../../types';
import { useState } from 'react';

interface ProjectCardProps {
  project: Project;
  onDelete: (id: string) => void;
}

const statusColors: Record<string, string> = {
  draft: 'bg-text-muted/20 text-text-muted',
  scripted: 'bg-primary/20 text-primary',
  images_generated: 'bg-accent/20 text-accent',
  videos_generated: 'bg-warning/20 text-warning',
  audio_generated: 'bg-success/20 text-success',
  editing: 'bg-primary-light/20 text-primary-light',
  exported: 'bg-success/20 text-success',
};

const statusLabels: Record<string, string> = {
  draft: 'Draft',
  scripted: 'Script Ready',
  images_generated: 'Images Ready',
  videos_generated: 'Videos Ready',
  audio_generated: 'Audio Ready',
  editing: 'Editing',
  exported: 'Exported',
};

export default function ProjectCard({ project, onDelete }: ProjectCardProps) {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);

  const handleClick = () => {
    if (project.status === 'editing' || project.status === 'exported') {
      navigate(`/editor/${project._id}`);
    } else {
      navigate(`/projects/${project._id}`);
    }
  };

  return (
    <div
      className="group bg-surface border border-border rounded-xl overflow-hidden hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 cursor-pointer"
      onClick={handleClick}
    >
      {/* Thumbnail */}
      <div className="aspect-[9/16] max-h-48 bg-surface-lighter relative overflow-hidden">
        {project.thumbnailUrl ? (
          <img src={project.thumbnailUrl} alt={project.title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Video className="w-10 h-10 text-text-muted" />
          </div>
        )}
        <div className="absolute top-2 left-2">
          <span className={`px-2 py-1 rounded-md text-xs font-medium ${statusColors[project.status]}`}>
            {statusLabels[project.status]}
          </span>
        </div>
        <div className="absolute top-2 right-2" onClick={(e) => e.stopPropagation()}>
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-1.5 bg-black/50 rounded-md text-white opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <MoreVertical className="w-4 h-4" />
          </button>
          {showMenu && (
            <div className="absolute right-0 top-8 bg-surface-lighter border border-border rounded-lg py-1 shadow-xl z-10">
              <button
                onClick={() => { onDelete(project._id); setShowMenu(false); }}
                className="flex items-center gap-2 px-3 py-2 text-sm text-danger hover:bg-danger/10 w-full"
              >
                <Trash2 className="w-4 h-4" /> Delete
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="font-medium truncate">{project.title}</h3>
        <p className="text-sm text-text-muted truncate mt-1">{project.topic}</p>
        <div className="flex items-center gap-2 mt-3 text-xs text-text-muted">
          <Clock className="w-3 h-3" />
          {new Date(project.updatedAt).toLocaleDateString()}
          <span className="ml-auto px-2 py-0.5 bg-surface-lighter rounded text-text-secondary capitalize">
            {project.platform}
          </span>
        </div>
      </div>
    </div>
  );
}
