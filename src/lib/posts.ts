import { getCollection } from 'astro:content';

export interface Post {
  slug: string;
  title: string;
  description: string;
  category: string;
  pubDate: Date;
  thumbnail?: string;
  bodyHtml?: string; // microCMS記事のみ
  entry?: any;      // Markdown記事のみ
}

async function fetchCmsPosts(): Promise<Post[]> {
  const key = import.meta.env.MICROCMS_API_KEY;
  if (!key) return [];
  try {
    const res = await fetch('https://point-hacks.microcms.io/api/v1/blog?limit=100&orders=-publishedAt', {
      headers: { 'X-MICROCMS-API-KEY': key },
    });
    if (!res.ok) return [];
    const data = await res.json();
    return (data.contents ?? []).map((c: any) => ({
      slug: c.id,
      title: c.title,
      description: c.description ?? '',
      category: Array.isArray(c.category) ? c.category[0] : (c.category ?? 'ポイ活日課'),
      pubDate: new Date(c.publishedAt),
      thumbnail: c.thumbnail?.url ?? `/images/${c.id}.webp`,
      bodyHtml: c.body ?? '',
    }));
  } catch {
    return [];
  }
}

export async function getPosts(): Promise<Post[]> {
  const md = (await getCollection('blog', ({ data }) => !data.draft)).map((p) => ({
    slug: p.id,
    title: p.data.title,
    description: p.data.description,
    category: p.data.category,
    pubDate: p.data.pubDate,
    thumbnail: p.data.thumbnail,
    entry: p,
  }));
  const cms = await fetchCmsPosts();
  return [...md, ...cms].sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());
}
