import { useEffect } from 'react';
import { useAuthStore } from '../store/authStore';
import { useProjectStore } from '../store/projectStore';
import ProjectCard from '../components/dashboard/ProjectCard';
import QuickActions from '../components/dashboard/QuickActions';
import { Loader2, FolderOpen } from 'lucide-react';

export default function Dashboard() {
  const { user } = useAuthStore();
  const { projects, isLoading, fetchProjects, deleteProject } = useProjectStore();

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  return (
    <div className="min-h-screen pt-20 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold font-[family-name:var(--font-display)]">
            Welcome back, {user?.displayName?.split(' ')[0]}
          </h1>
          <p className="text-text-muted mt-2">
            {user?.plan === 'free' ? `${user?.creditsRemaining} free videos remaining` : `${user?.plan} plan`}
          </p>
        </div>

        {/* Quick Actions */}
        <div className="mb-10">
          <h2 className="text-lg font-semibold mb-4">Create New Video</h2>
          <QuickActions />
        </div>

        {/* Projects Grid */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Your Projects</h2>

          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 text-primary animate-spin" />
            </div>
          ) : projects.length === 0 ? (
            <div className="text-center py-20 bg-surface border border-border rounded-2xl">
              <FolderOpen className="w-12 h-12 text-text-muted mx-auto" />
              <h3 className="text-lg font-medium mt-4">No projects yet</h3>
              <p className="text-text-muted mt-2">Create your first AI video to get started</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {projects.map((project) => (
                <ProjectCard key={project._id} project={project} onDelete={deleteProject} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
