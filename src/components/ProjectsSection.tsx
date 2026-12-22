import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { projectCategories, projectsList, siteConfig } from '../content/portfolio';
import type { ProjectItem } from '../types/portfolio';
import { ProjectModal } from './ProjectModal';
import { ProjectPlaceholder } from './ProjectPlaceholder';

function ProjectCard({
  project,
  isWide,
  actionLabel,
  onSelect,
}: {
  project: ProjectItem;
  isWide: boolean;
  actionLabel: string;
  onSelect: (project: ProjectItem) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors duration-150 hover:border-slate-300 ${
        isWide ? 'lg:col-span-2 lg:grid lg:grid-cols-12 lg:min-h-0' : 'col-span-1'
      }`}
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        aria-label={`Abrir detalles del proyecto: ${project.title}`}
        className={`relative block w-full overflow-hidden bg-slate-100 text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-blue-700 ${
          isWide ? 'aspect-[4/3] lg:col-span-7 lg:aspect-auto lg:h-full' : 'aspect-[4/3]'
        }`}
      >
        {project.image?.trim() && !imgFailed ? (
          <img
            src={project.image}
            alt={project.imageAlt || project.title}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <ProjectPlaceholder title={project.title} category={project.category} />
        )}
      </button>

      <div
        className={`flex flex-1 flex-col justify-between p-6 ${
          isWide ? 'lg:col-span-5 lg:p-8' : ''
        }`}
      >
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="font-medium text-blue-700">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">{project.year}</span>
            <span aria-hidden="true">·</span>
            <span>{project.duration}</span>
          </div>

          <h3 className="font-display mt-3 text-xl font-semibold tracking-tight text-slate-900 text-balance">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="text-left transition-colors duration-150 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
            >
              {project.title}
            </button>
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-slate-600">{project.summary}</p>
        </div>

        <div className="mt-6">
          <div className="grid grid-cols-3 gap-3 border-t border-slate-200 pt-4">
            {project.results.map((metric) => (
              <div key={metric.label}>
                <p className="font-mono-tabular text-base font-medium text-slate-900">
                  {metric.value}
                </p>
                <p className="mt-0.5 text-xs leading-tight text-slate-500">{metric.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between gap-4 border-t border-slate-100 pt-4">
            <p className="truncate text-xs text-slate-500" title={project.stack.join(' · ')}>
              {project.stack.slice(0, 3).join(' · ')}
            </p>

            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
            >
              {actionLabel}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const { projectsSection } = siteConfig;
  const [selectedCategory, setSelectedCategory] = useState<string>(projectsSection.allFilterLabel);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    selectedCategory === projectsSection.allFilterLabel
      ? projectsList
      : projectsList.filter((project) => project.category === selectedCategory);

  return (
    <section id="proyectos" className="border-b border-slate-200 bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-700">{projectsSection.eyebrow}</p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl text-balance">
              {projectsSection.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {projectsSection.description}
            </p>
          </div>

          <div
            role="group"
            aria-label="Filtrar proyectos por categoría"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1 self-start md:self-auto"
          >
            {projectCategories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              isWide={
                selectedCategory === projectsSection.allFilterLabel &&
                (project.featured ?? index === 0)
              }
              actionLabel={projectsSection.cardActionLabel}
              onSelect={setActiveProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}
