interface ProgressBarProps {
  progress: number;
  label?: string;
  message?: string;
  variant?: 'primary' | 'success' | 'danger';
}

const variants = {
  primary: 'bg-primary',
  success: 'bg-success',
  danger: 'bg-danger',
};

export default function ProgressBar({ progress, label, message, variant = 'primary' }: ProgressBarProps) {
  return (
    <div className="w-full space-y-2">
      {(label || message) && (
        <div className="flex items-center justify-between text-sm">
          {label && <span className="text-text-secondary">{label}</span>}
          {message && <span className="text-text-muted">{message}</span>}
        </div>
      )}
      <div className="w-full h-2 bg-surface-lighter rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${variants[variant]}`}
          style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
        />
      </div>
    </div>
  );
}
