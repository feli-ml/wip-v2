import { Layers } from 'lucide-react';
import { useId } from 'react';

interface ProjectPlaceholderProps {
  title: string;
  category: string;
  className?: string;
}

export function ProjectPlaceholder({
  title,
  category,
  className = '',
}: ProjectPlaceholderProps) {
  const patternId = useId();

  return (
    <div
      className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-slate-100 to-slate-200/70 p-6 text-center ${className}`}
    >
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-70"
      >
        <defs>
          <pattern id={patternId} width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#CBD5E1" strokeWidth="0.75" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>

      <div className="relative z-10 flex max-w-xs flex-col items-center">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-blue-700">
          <Layers className="h-5 w-5" aria-hidden="true" />
        </div>
        <p className="mt-3.5 text-xs font-medium text-blue-700">{category}</p>
        <p className="font-display mt-1 text-base font-semibold tracking-tight text-slate-800 text-balance">
          {title}
        </p>
      </div>
    </div>
  );
}
