import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '@i18n/index.ts';

export type Post = CollectionEntry<'blog'>;

export async function getPosts(locale: Locale): Promise<Post[]> {
  const posts = await getCollection('blog', (e) => e.data.locale === locale && !e.data.draft);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
