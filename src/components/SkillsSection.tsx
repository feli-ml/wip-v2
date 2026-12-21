import { useState } from 'react';
import { siteConfig, skillCategories, skillsData } from '../content/portfolio';

export function SkillsSection() {
  const { skillsSection } = siteConfig;
  const [filter, setFilter] = useState<string>(skillsSection.allFilterLabel);

  const visibleGroups =
    filter === skillsSection.allFilterLabel
      ? skillsData.groups
      : skillsData.groups.filter((group) => group.category === filter);

  return (
    <section id="habilidades" className="border-b border-slate-200 bg-slate-50 py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-700">{skillsSection.eyebrow}</p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl text-balance">
              {skillsSection.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {skillsSection.description}
            </p>
          </div>

          <div
            role="group"
            aria-label="Filtrar habilidades por área"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-slate-200/70 p-1 self-start md:self-auto"
          >
            {skillCategories.map((item) => {
              const isActive = filter === item;
              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setFilter(item)}
                  className={`rounded-lg px-3 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className={`mt-10 grid grid-cols-1 gap-6 ${
            visibleGroups.length === 1 ? 'lg:grid-cols-1' : 'lg:grid-cols-3'
          }`}
        >
          {visibleGroups.map((group) => (
            <div
              key={group.number}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-7"
            >
              <div>
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono-tabular text-sm font-medium text-blue-700">
                    {group.number}
                  </span>
                  <h3 className="font-display text-xl font-semibold tracking-tight text-slate-900">
                    {group.title}
                  </h3>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">{group.description}</p>

                <ul className="mt-6 divide-y divide-slate-100 border-t border-slate-200">
                  {group.items.map((skill) => (
                    <li key={skill.name} className="py-3.5 first:pt-4 last:pb-0">
                      <p className="text-sm font-semibold text-slate-900">{skill.name}</p>
                      <p className="mt-0.5 text-xs font-medium text-blue-700">{skill.context}</p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        {skill.application}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium text-blue-700">{skillsData.learning.eyebrow}</p>
              <h3 className="font-display mt-1.5 text-2xl font-semibold tracking-tight text-slate-900 text-balance">
                {skillsData.learning.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {skillsData.learning.description}
              </p>
            </div>

            <div className="grid grid-cols-1 divide-y divide-slate-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:col-span-8">
              {skillsData.learning.milestones.map((milestone, idx) => (
                <div
                  key={milestone.topic}
                  className="py-4 first:pt-0 last:pb-0 sm:px-6 sm:py-0 sm:first:pl-0 sm:last:pr-0"
                >
                  <p className="font-mono-tabular text-xs font-medium text-slate-500">
                    0{idx + 1}. {milestone.reference}
                  </p>
                  <h4 className="font-display mt-2 text-base font-semibold text-slate-900">
                    {milestone.topic}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{milestone.focus}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
