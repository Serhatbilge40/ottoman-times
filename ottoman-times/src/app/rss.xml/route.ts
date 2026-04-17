import { mockArticles } from "@/lib/mock-data";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

function escapeXml(text: string): string {
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&apos;");
}

export async function GET() {
    const items = mockArticles
        .slice()
        .sort((a, b) => (b.published_at ?? "").localeCompare(a.published_at ?? ""))
        .map((a) => {
            const pubDate = a.published_at ? new Date(a.published_at).toUTCString() : new Date().toUTCString();
            return `
    <item>
      <title>${escapeXml(a.title)}</title>
      <link>${SITE_URL}/article/${a.slug}</link>
      <guid isPermaLink="true">${SITE_URL}/article/${a.slug}</guid>
      <description>${escapeXml(a.excerpt ?? "")}</description>
      ${a.author?.full_name ? `<author>editorial@ottomantimes.com (${escapeXml(a.author.full_name)})</author>` : ""}
      ${a.category?.name ? `<category>${escapeXml(a.category.name)}</category>` : ""}
      <pubDate>${pubDate}</pubDate>
    </item>`;
        })
        .join("");

    const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Ottoman Times</title>
    <link>${SITE_URL}</link>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
    <description>Nachrichten, Analysen und Berichte aus Politik, Wirtschaft, Kultur und Geschichte.</description>
    <language>de-de</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    ${items}
  </channel>
</rss>`;

    return new Response(rss, {
        headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600, s-maxage=3600",
        },
    });
}
