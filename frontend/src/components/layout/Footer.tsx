import { Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gradient-to-br from-primary to-accent rounded-md flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold font-[family-name:var(--font-display)]">Qlaa</span>
          </div>
          <p className="text-sm text-text-muted">
            AI-powered short-form video creation
          </p>
          <p className="text-sm text-text-muted">
            &copy; {new Date().getFullYear()} Qlaa. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
