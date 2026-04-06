import { useEffect } from 'react';
import { useProjectStore } from '../store/projectStore';
import { Download, Video } from 'lucide-react';
import { Loader2 } from 'lucide-react';

export default function Gallery() {
  const { projects, isLoading, fetchProjects } = useProjectStore();

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const exportedProjects = projects.filter((p) => p.status === 'exported' && p.exportUrl);

  return (
    <div className="min-h-screen pt-20 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold font-[family-name:var(--font-display)] mb-2">Gallery</h1>
        <p className="text-text-muted mb-8">Your exported videos</p>

        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 text-primary animate-spin" />
          </div>
        ) : exportedProjects.length === 0 ? (
          <div className="text-center py-20 bg-surface border border-border rounded-2xl">
            <Video className="w-12 h-12 text-text-muted mx-auto" />
            <h3 className="text-lg font-medium mt-4">No exported videos yet</h3>
            <p className="text-text-muted mt-2">Create and export your first video to see it here</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {exportedProjects.map((project) => (
              <div key={project._id} className="bg-surface border border-border rounded-xl overflow-hidden group">
                <div className="aspect-[9/16] relative bg-surface-lighter">
                  {project.thumbnailUrl ? (
                    <img src={project.thumbnailUrl} alt={project.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Video className="w-10 h-10 text-text-muted" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                    {project.exportUrl && (
                      <a
                        href={project.exportUrl}
                        download
                        className="p-3 bg-primary rounded-full text-white hover:bg-primary-dark transition-colors"
                      >
                        <Download className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-medium truncate">{project.title}</h3>
                  <p className="text-sm text-text-muted mt-1">
                    {new Date(project.updatedAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
