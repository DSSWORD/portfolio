import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from './i18n';

export interface BlogPost {
  slug: string;
  entry: CollectionEntry<'blog'>;
  contentLocale: Locale;
}

export async function getBlogPosts(locale: Locale): Promise<BlogPost[]> {
  const posts = new Map<string, BlogPost>();

  for (const entry of await getCollection('blog')) {
    const contentLocale = entry.id.startsWith('en/') ? 'en' : 'zh-CN';
    const slug = contentLocale === 'en' ? entry.id.slice('en/'.length) : entry.id;
    if (!posts.has(slug) || contentLocale === locale) {
      posts.set(slug, { slug, entry, contentLocale });
    }
  }

  return [...posts.values()].sort(
    (first, second) => second.entry.data.published.getTime() - first.entry.data.published.getTime(),
  );
}

export function formatBlogDate(date: Date, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === 'en' ? 'en-AU' : locale, {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(date);
}
