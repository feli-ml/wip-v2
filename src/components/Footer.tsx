import { siteConfig } from '../content/portfolio';

export function Footer() {
  const { profile, navigation, footer } = siteConfig;

  return (
    <footer className="border-t border-slate-200 bg-slate-50 py-10">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-base font-semibold text-slate-900">{profile.name}</p>
            <p className="mt-1 text-xs text-slate-600">{profile.roleLine}</p>
          </div>

          <nav
            aria-label="Navegación del pie de página"
            className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-600"
          >
            {navigation.links.map((item) => (
              <a key={item.href} href={item.href} className="hover:text-slate-900 whitespace-nowrap">
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>{footer.copyrightText}</p>
          <p>
            {footer.creditsPrefix}{' '}
            <span className="font-medium text-slate-700">{footer.creditsHighlight}</span>.
          </p>
        </div>
      </div>
    </footer>
  );
}
