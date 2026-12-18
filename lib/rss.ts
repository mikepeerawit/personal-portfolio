// The blog's RSS 2.0 feed, built as a string. Pure: it is handed the Posts and
// the site's origin, so what the feed contains — and that it escapes what it
// contains — is tested without the filesystem. The route that serves it is
// `app/blog/rss.xml/route.ts`, and it hands this published Posts only (see
// ADR-0010): a Draft is never in the feed, in any environment.

import type { PostSummary } from "@/lib/post";

export const feedPath = "/blog/rss.xml";

// For `alternates.types` in metadata: the `<link rel="alternate">` a feed
// reader discovers the feed by.
export function feedAlternate(siteName: string) {
  return {
    "application/rss+xml": [{ url: feedPath, title: `${siteName} — Blog` }],
  };
}

export function escapeXml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

// RFC 822, as RSS 2.0 requires. Midnight UTC, for the same reason
// `formatPostDate` formats in UTC: a Post's date is a calendar day.
function rfc822(date: string): string {
  return new Date(`${date}T00:00:00Z`).toUTCString();
}

export type FeedChannel = {
  // Origin with no trailing slash, e.g. `https://mikepeerawit.com`.
  siteUrl: string;
  title: string;
  description: string;
};

export function buildRssFeed(
  posts: readonly PostSummary[],
  channel: FeedChannel,
): string {
  const blogUrl = `${channel.siteUrl}/blog`;

  const items = posts.map((post) => {
    const url = `${blogUrl}/${post.slug}`;
    return [
      "    <item>",
      `      <title>${escapeXml(post.title)}</title>`,
      `      <link>${escapeXml(url)}</link>`,
      `      <guid isPermaLink="true">${escapeXml(url)}</guid>`,
      `      <pubDate>${rfc822(post.date)}</pubDate>`,
      `      <description>${escapeXml(post.summary)}</description>`,
      ...post.tags.map((tag) => `      <category>${escapeXml(tag)}</category>`),
      "    </item>",
    ].join("\n");
  });

  // The newest Post's date rather than the build time, so rebuilding without
  // a new Post does not tell every reader the feed changed.
  const lastBuildDate = posts[0]
    ? [`    <lastBuildDate>${rfc822(posts[0].date)}</lastBuildDate>`]
    : [];

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    `    <title>${escapeXml(channel.title)}</title>`,
    `    <link>${escapeXml(blogUrl)}</link>`,
    `    <description>${escapeXml(channel.description)}</description>`,
    "    <language>en</language>",
    `    <atom:link href="${escapeXml(channel.siteUrl + feedPath)}" rel="self" type="application/rss+xml"/>`,
    ...lastBuildDate,
    ...items,
    "  </channel>",
    "</rss>",
    "",
  ].join("\n");
}
