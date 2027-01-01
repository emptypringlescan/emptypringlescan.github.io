import { getCollection } from 'astro:content';

export const SITE = {
  name: 'Jmqkpmv',
  description: 'Personal website of Jmqkpmv: a blog, and some less serious stuff.',
};

/** Prefix an internal path with the base path the site is served from. */
export const link = (path: string) =>
  `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;

export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

/** Newest first. Drafts show up in `npm run dev` but are never built. */
export async function getPosts() {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
