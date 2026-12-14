import { defaultLang, isLang, locales, type Lang } from './index';

/** Path without the language prefix, e.g. `/en/about` -> `about`, `/about` -> `/about`. */
export function getRouteFromUrl(url: URL): string {
  const pathname = url.pathname;
  const parts = pathname.split('/');

  if (isLang(parts[1])) {
    return parts.slice(2).join('/') || '/';
  }
  return pathname;
}

export function getLocalizedPath(path: string, locale: Lang): string {
  if (locale === defaultLang) {
    return path === '/' ? '/' : `/${path.replace(/^\//, '')}`;
  }
  return path === '/' ? `/${locale}` : `/${locale}/${path.replace(/^\//, '')}`;
}

export function getAlternateLinks(path: string) {
  return locales.map((lang) => ({
    lang,
    href: getLocalizedPath(path, lang),
  }));
}

/**
 * getStaticPaths for pages under `src/pages/[...lang]/`. Each page file is
 * written once and built for every locale: French (default) at `/`, others
 * under `/<lang>/`.
 */
export function getLangStaticPaths() {
  return locales.map((lang) => ({
    params: { lang: lang === defaultLang ? undefined : lang },
    props: { lang },
  }));
}
