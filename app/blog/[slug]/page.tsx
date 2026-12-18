import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/sections/header";
import PostMeta from "@/components/blog/post-meta";
import { getVisiblePost, getVisiblePosts, renderPostBody } from "@/lib/posts";
import { feedAlternate } from "@/lib/rss";
import { siteIdentity } from "@/lib/site-identity";

// Only the slugs generated below exist. In a production build Drafts are not
// among them, so a Draft's URL is a 404 rather than a page rendered on demand.
export const dynamicParams = false;

export function generateStaticParams() {
  return getVisiblePosts().map((post) => ({ slug: post.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getVisiblePost((await params).slug);
  if (!post) return {};

  const title = `${post.title} — ${siteIdentity.name}`;
  const url = `/blog/${post.slug}`;
  return {
    title,
    description: post.summary,
    alternates: { canonical: url, types: feedAlternate(siteIdentity.name) },
    authors: [{ name: siteIdentity.name, url: siteIdentity.url }],
    keywords: post.tags.length > 0 ? post.tags : undefined,
    openGraph: {
      type: "article",
      title,
      description: post.summary,
      url,
      publishedTime: post.date,
      authors: [siteIdentity.name],
      tags: post.tags,
    },
    // The image is `opengraph-image.tsx` beside this file; the Twitter card
    // falls back to it, as the site's own card does.
    twitter: { card: "summary_large_image", title, description: post.summary },
    // A Draft is only ever rendered on a preview deployment or the dev server;
    // even there it should not be indexed.
    ...(post.draft && { robots: { index: false, follow: false } }),
  };
}

export default async function PostPage({ params }: Props) {
  const post = getVisiblePost((await params).slug);
  if (!post) notFound();

  return (
    <main className="flex min-h-screen flex-col">
      <Header sectionBase="/" />
      <div className="w-full">
        <article className="max-w-[650px] mx-auto px-4 md:px-6 pt-6 pb-12 md:pt-10 md:pb-20">
          <Link
            href="/blog"
            className="text-sm text-foreground/60 hover:text-foreground transition-all duration-300"
          >
            ← All posts
          </Link>
          <h1 className="text-2xl font-semibold tracking-tight mt-6 mb-2">
            {post.title}
          </h1>
          <PostMeta post={post} />
          <div
            className="post-body mt-10"
            dangerouslySetInnerHTML={{ __html: renderPostBody(post) }}
          />
        </article>
      </div>
    </main>
  );
}
