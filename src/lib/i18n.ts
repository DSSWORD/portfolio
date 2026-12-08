export const locales = ['zh-CN', 'en'] as const;
export type Locale = (typeof locales)[number];

const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

export const sectionLabels = {
  'zh-CN': { projects: '作品集', blog: '博客', library: '游戏库', research: '调研' },
  en: { projects: 'Portfolio', blog: 'Blog', library: 'Game Library', research: 'Research' },
} as const;

export function localeFromParam(lang?: string): Locale {
  return lang === 'en' ? 'en' : 'zh-CN';
}

export function languageParam(locale: Locale): string | undefined {
  return locale === 'en' ? 'en' : undefined;
}

export function localizedPath(locale: Locale, path = ''): string {
  const prefix = locale === 'en' ? 'en/' : '';
  return `${base}${prefix}${path}`;
}

export function unlocalizedPath(pathname: string, locale: Locale): string {
  const prefix = localizedPath(locale);
  return pathname.startsWith(prefix) ? pathname.slice(prefix.length) : '';
}
