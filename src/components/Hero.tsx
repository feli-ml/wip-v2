import { ArrowDownRight, ArrowUpRight, UserRound } from 'lucide-react';
import { useState } from 'react';
import { siteConfig } from '../content/portfolio';

export function Hero() {
  const [avatarFailed, setAvatarFailed] = useState(false);
  const { profile, hero } = siteConfig;

  const hasAvatar = Boolean(profile.avatar?.trim()) && !avatarFailed;
  const initials = profile.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <section id="inicio" className="border-b border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-6 pt-12 pb-14 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="flex flex-col justify-between lg:col-span-7 lg:py-2">
            <div>
              <p className="text-sm font-medium text-blue-700">{profile.roleLine}</p>

              <h1
                className="font-display mt-5 font-semibold tracking-tight text-slate-900 text-balance"
                style={{ fontSize: 'clamp(2.5rem, 4.4vw, 3.75rem)', lineHeight: 1.06 }}
              >
                {hero.headline}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600">{hero.bio}</p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6">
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

          <div className="lg:col-span-5">
            <div className="relative mx-auto flex h-full w-full max-w-md flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white lg:mx-0 lg:max-w-none lg:min-h-[420px]">
              {hasAvatar ? (
                <>
                  <img
                    src={profile.avatar}
                    alt={profile.avatarAlt || profile.name}
                    referrerPolicy="no-referrer"
                    onError={() => setAvatarFailed(true)}
                    className="aspect-[4/5] w-full object-cover object-top lg:aspect-auto lg:h-full lg:min-h-[420px]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent p-6 pt-16">
                    <p className="font-display text-lg font-semibold tracking-tight text-white">
                      {profile.name}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-slate-200">{profile.location}</p>
                  </div>
                </>
              ) : (
                <div className="relative flex aspect-[4/5] w-full flex-col justify-between bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200/75 lg:aspect-auto lg:h-full lg:min-h-[420px]">
                  <svg
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full text-slate-300/60"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <defs>
                      <pattern
                        id="portrait-grid"
                        width="32"
                        height="32"
                        patternUnits="userSpaceOnUse"
                      >
                        <path
                          d="M 32 0 L 0 0 0 32"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="0.75"
                        />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#portrait-grid)" />
                  </svg>

                  <div className="relative z-10 flex flex-1 flex-col items-center justify-center p-8 text-center">
                    <div
                      aria-label={`Espacio para foto de perfil o logo de ${profile.name}`}
                      className="flex h-28 w-28 items-center justify-center rounded-full border border-slate-200 bg-white sm:h-32 sm:w-32"
                    >
                      <span className="font-display text-4xl font-semibold tracking-tight text-slate-800 select-none">
                        {initials}
                      </span>
                    </div>
                    <p className="mt-6 text-sm font-medium text-slate-700">
                      Foto de perfil o logo
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Formato vertical 4:5 o cuadrado 1:1
                    </p>
                  </div>

                  <div className="relative z-10 flex items-center justify-between gap-4 border-t border-slate-200/90 bg-white/85 px-6 py-4 backdrop-blur-xs">
                    <div className="min-w-0">
                      <p className="font-display text-base font-semibold tracking-tight text-slate-900 truncate">
                        {profile.name}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600 truncate">{profile.location}</p>
                    </div>
                    <UserRound className="h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
                  </div>
                </div>
              )}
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
