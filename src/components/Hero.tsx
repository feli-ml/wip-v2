import { ArrowDownRight, ArrowUpRight, Compass } from 'lucide-react';
import { useState } from 'react';
import { siteConfig } from '../content/portfolio';

export function Hero() {
  const [imgFailed, setImgFailed] = useState(false);
  const { profile, hero } = siteConfig;

  return (
    <section id="inicio" className="border-b border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-6 pt-12 pb-14 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-sm font-medium text-blue-700">{profile.roleLine}</p>

              <h1
                className="font-display mt-4 font-semibold tracking-tight text-slate-900 text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', lineHeight: 1.08 }}
              >
                {hero.headline}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600">{hero.bio}</p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href={hero.primaryCtaHref}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-blue-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                {hero.primaryCtaLabel}
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={hero.secondaryCtaHref}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 underline underline-offset-4 decoration-slate-300 transition-colors duration-150 hover:text-slate-900 hover:decoration-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
              >
                {hero.secondaryCtaLabel}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
              {!imgFailed ? (
                <img
                  src={hero.image}
                  alt={hero.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-8 text-center">
                  <Compass className="h-10 w-10 text-blue-700" aria-hidden="true" />
                  <p className="font-display mt-4 text-lg font-semibold text-slate-900">
                    {hero.fallbackTitle}
                  </p>
                  <p className="mt-1 text-sm text-slate-600">{hero.fallbackSubtitle}</p>
                </div>
              )}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/75 via-slate-950/25 to-transparent p-5">
                <p className="text-xs font-medium text-slate-100">{hero.imageCaption}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 divide-y divide-slate-200 border-t border-slate-200 pt-8 sm:grid-cols-2 sm:divide-y-0 sm:gap-8 lg:grid-cols-4">
          {hero.metrics.map((metric) => (
            <div key={metric.value} className="py-3 sm:py-0">
              <p className="font-mono-tabular text-2xl font-medium tracking-tight text-slate-900">
                {metric.value}
              </p>
              <p className="mt-1.5 text-sm leading-snug text-slate-600">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
