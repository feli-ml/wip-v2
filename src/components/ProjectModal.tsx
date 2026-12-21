import { ArrowUpRight, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { siteConfig } from '../content/portfolio';
import type { ProjectItem } from '../types/portfolio';
import { ProjectPlaceholder } from './ProjectPlaceholder';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const { projectsSection } = siteConfig;

  useEffect(() => {
    setImgFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-6 py-4 backdrop-blur-sm">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
            <span className="text-blue-700">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">{project.year}</span>
            <span aria-hidden="true">·</span>
            <span>{project.duration}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar detalle del proyecto"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors duration-150 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="aspect-[16/9] w-full overflow-hidden border-b border-slate-200 bg-slate-100">
          {project.image?.trim() && !imgFailed ? (
            <img
              src={project.image}
              alt={project.imageAlt || project.title}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <ProjectPlaceholder title={project.title} category={project.category} />
          )}
        </div>

        <div className="p-6 sm:p-8">
          <h3
            id="project-modal-title"
            className="font-display text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl text-balance"
          >
            {project.title}
          </h3>
          <p className="mt-2 text-base text-slate-600">{project.subtitle}</p>

          <div className="mt-6 grid grid-cols-1 divide-y divide-slate-200 border-y border-slate-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {project.results.map((metric) => (
              <div key={metric.label} className="py-4 sm:px-5 sm:first:pl-0 sm:last:pr-0">
                <p className="font-mono-tabular text-2xl font-medium text-slate-900">
                  {metric.value}
                </p>
                <p className="mt-1 text-xs text-slate-500">{metric.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-7 space-y-6">
            <div>
              <h4 className="font-display text-base font-semibold text-slate-900">
                {projectsSection.modalProblemTitle}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{project.problem}</p>
            </div>

            <div>
              <h4 className="font-display text-base font-semibold text-slate-900">
                {projectsSection.modalMethodologyTitle}
              </h4>
              <ol className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-600">
                {project.methodology.map((step, idx) => (
                  <li key={step} className="flex gap-3">
                    <span className="font-mono-tabular text-xs font-medium text-blue-700 pt-0.5 shrink-0">
                      0{idx + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="border-t border-slate-200 pt-6">
              <p className="text-xs font-medium text-slate-500">{projectsSection.modalToolsLabel}</p>
              <p className="mt-1.5 text-sm text-slate-800">{project.stack.join(' · ')}</p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-blue-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              {project.repoLabel}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors duration-150 hover:bg-slate-100 whitespace-nowrap shrink-0"
            >
              {projectsSection.modalCloseLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
