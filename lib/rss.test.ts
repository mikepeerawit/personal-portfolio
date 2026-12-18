import { describe, expect, it } from "vitest";
import { parsePost, publishedPosts, toPostSummary } from "@/lib/post";
import { buildRssFeed, escapeXml, feedAlternate } from "@/lib/rss";

const channel = {
  siteUrl: "https://mikepeerawit.com",
  title: "Blog — Someone",
  description: "Notes & things",
};

const file = (slug: string, fm: string[]) =>
  parsePost(slug, `---\n${fm.join("\n")}\n---\nBody text.\n`);

const published = file("caching-notes", [
  'title: "Caching <fast> & \\"safe\\""',
  "date: 2026-12-18",
  "summary: It's about Tom & Jerry's <cache>.",
  "tags: [next.js, a&b]",
  "draft: false",
]);
const older = file("older-post", [
  "title: Older",
  "date: 2026-06-01",
  "summary: Older summary.",
  "draft: false",
]);
const draft = file("secret-draft", [
  "title: Secret draft title",
  "date: 2026-12-25",
  "summary: Not yet.",
  "draft: true",
]);

// What the feed route does: published Posts only, then the feed.
const feedFor = (posts: Parameters<typeof publishedPosts>[0]) =>
  buildRssFeed(publishedPosts(posts).map(toPostSummary), channel);

describe("escapeXml", () => {
  it("escapes the five XML special characters", () => {
    expect(escapeXml(`<a href="x">Tom & Jerry's</a>`)).toBe(
      "&lt;a href=&quot;x&quot;&gt;Tom &amp; Jerry&apos;s&lt;/a&gt;",
    );
  });
});

describe("buildRssFeed", () => {
  const xml = feedFor([older, draft, published]);

  it("is an RSS 2.0 document with a self link and canonical URLs", () => {
    expect(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"')).toBe(true);
    expect(xml).toContain("<link>https://mikepeerawit.com/blog</link>");
    expect(xml).toContain(
      '<atom:link href="https://mikepeerawit.com/blog/rss.xml" rel="self" type="application/rss+xml"/>',
    );
    expect(xml).toContain("<description>Notes &amp; things</description>");
  });

  it("lists published posts newest first, with permalink, date and tags", () => {
    expect(xml.indexOf("caching-notes")).toBeLessThan(xml.indexOf("older-post"));
    expect(xml).toContain(
      '<guid isPermaLink="true">https://mikepeerawit.com/blog/caching-notes</guid>',
    );
    expect(xml).toContain("<pubDate>Fri, 18 Dec 2026 00:00:00 GMT</pubDate>");
    expect(xml).toContain("<lastBuildDate>Fri, 18 Dec 2026 00:00:00 GMT</lastBuildDate>");
    expect(xml).toContain("<category>next.js</category>");
    expect(xml.match(/<item>/g)).toHaveLength(2);
  });

  it("never includes a draft", () => {
    expect(xml).not.toContain("secret-draft");
    expect(xml).not.toContain("Secret draft title");
  });

  it("escapes titles, summaries and tags", () => {
    expect(xml).toContain(
      "<title>Caching &lt;fast&gt; &amp; &quot;safe&quot;</title>",
    );
    expect(xml).toContain(
      "<description>It&apos;s about Tom &amp; Jerry&apos;s &lt;cache&gt;.</description>",
    );
    expect(xml).toContain("<category>a&amp;b</category>");
    expect(xml).not.toMatch(/&(?!amp;|lt;|gt;|quot;|apos;)/);
  });

  it("is still a valid channel with no posts", () => {
    const empty = feedFor([draft]);
    expect(empty).not.toContain("<item>");
    expect(empty).not.toContain("<lastBuildDate>");
    expect(empty).toContain("</channel>\n</rss>");
  });
});

describe("feedAlternate", () => {
  it("advertises the feed for metadata alternates.types", () => {
    expect(feedAlternate("Someone")).toEqual({
      "application/rss+xml": [{ url: "/blog/rss.xml", title: "Someone — Blog" }],
    });
  });
});
