import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE, getPosts, link } from '../lib/site';

export async function GET(context: APIContext) {
  const posts = await getPosts();
  return rss({
    title: SITE.name,
    description: SITE.description,
    site: new URL(link('/'), context.site).href,
    items: posts.map(({ id, data }) => ({
      title: data.title,
      description: data.description,
      pubDate: data.date,
      link: new URL(link(`blog/${id}/`), context.site).href,
    })),
  });
}
