import { getCollection } from 'astro:content';

export async function GET(context) {
  const posts = (await getCollection('blog', ({ data }) => !data.draft))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
  const items = posts.map((post) => `
    <item>
      <title>${post.data.title}</title>
      <link>${new URL(`/blog/${post.id}/`, context.site).href}</link>
      <description>${post.data.description}</description>
      <pubDate>${post.data.pubDate.toUTCString()}</pubDate>
    </item>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
  <title>Point Hacks</title>
  <link>${context.site}</link>
  <description>ポイ活の裏技と実録</description>${items}
</channel></rss>`, { headers: { 'Content-Type': 'application/xml' } });
}
