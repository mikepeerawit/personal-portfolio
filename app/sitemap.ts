import type { MetadataRoute } from "next";
import { getPublishedPosts } from "@/lib/posts";
import { siteIdentity } from "@/lib/site-identity";

// Serves `/sitemap.xml`.
//
// The home page, the blog index, and one entry per published Post. The five
// sections in the Page Outline are anchors on the home page rather than URLs
// of their own, and listing them here would claim five documents exist where
// there is one — a crawler that follows them finds the same page five times.
//
// Posts come from `getPublishedPosts`, never the visible list: a Draft is
// absent from the sitemap in every environment, previews included.
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPublishedPosts();

  return [
    {
      url: siteIdentity.url,
      // Build time, which is the closest honest answer available: the page is
      // static, so the last time it could have changed is the last time it was
      // built.
      lastModified: new Date(),
      changeFrequency: "monthly",
    },
    {
      url: `${siteIdentity.url}/blog`,
      lastModified: posts[0] ? new Date(`${posts[0].date}T00:00:00Z`) : new Date(),
      changeFrequency: "weekly",
    },
    ...posts.map((post) => ({
      url: `${siteIdentity.url}/blog/${post.slug}`,
      lastModified: new Date(`${post.date}T00:00:00Z`),
      changeFrequency: "yearly" as const,
    })),
  ];
}
