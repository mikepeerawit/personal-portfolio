import type { Metadata } from "next";
import Header from "@/components/sections/header";
import PostList from "@/components/blog/post-list";
import { toPostSummary } from "@/lib/post";
import { getVisiblePosts } from "@/lib/posts";
import { feedAlternate, feedPath } from "@/lib/rss";
import {
  blogDescription as description,
  blogTitle as title,
  siteIdentity,
} from "@/lib/site-identity";

export const metadata: Metadata = {
  title,
  description,
  // `alternates` replaces the layout's whole object rather than merging into
  // it, so the feed link is named again here.
  alternates: { canonical: "/blog", types: feedAlternate(siteIdentity.name) },
  openGraph: { title, description, url: "/blog", type: "website" },
  twitter: { title, description },
};

export default function BlogIndex() {
  const posts = getVisiblePosts().map(toPostSummary);

  return (
    <main className="flex min-h-screen flex-col">
      <Header sectionBase="/" />
      <div className="w-full">
        <div className="max-w-[650px] mx-auto px-4 md:px-6 pt-6 pb-12 md:pt-10 md:pb-20">
          <div className="flex items-baseline justify-between gap-4 mb-2 pt-4">
            <h1 className="text-2xl font-semibold tracking-tight">Blog</h1>
            <a
              href={feedPath}
              className="text-sm text-foreground/60 hover:text-foreground transition-all duration-300"
            >
              RSS
            </a>
          </div>
          <p className="text-muted-foreground mb-10">
            Things I learn while working, and other things worth writing down.
          </p>
          <PostList posts={posts} />
        </div>
      </div>
    </main>
  );
}
