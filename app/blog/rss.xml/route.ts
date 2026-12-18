import { getPublishedPosts } from "@/lib/posts";
import { toPostSummary } from "@/lib/post";
import { buildRssFeed } from "@/lib/rss";
import {
  blogDescription,
  blogTitle,
  siteIdentity,
} from "@/lib/site-identity";

// Serves `/blog/rss.xml`, generated once at build like every other blog page.
//
// Published Posts only, in every environment — the rule the sitemap follows
// (ADR-0010). A preview deployment's feed must not hand a Draft to a feed
// reader, which would keep it long after the Draft changed or vanished.
export const dynamic = "force-static";

export function GET() {
  const xml = buildRssFeed(getPublishedPosts().map(toPostSummary), {
    siteUrl: siteIdentity.url,
    title: blogTitle,
    description: blogDescription,
  });
  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
