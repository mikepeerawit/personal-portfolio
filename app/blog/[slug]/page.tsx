import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import PostMeta from "@/components/blog/post-meta";
import { adjacentPosts, type Post } from "@/lib/post";
import { getVisiblePosts, renderPostBody } from "@/lib/posts";
import { feedAlternate, feedPath } from "@/lib/rss";
import { siteIdentity } from "@/lib/site-identity";

// Only the slugs generated below exist. In a production build Drafts are not
// among them, so a Draft's URL is a 404 rather than a page rendered on demand.
export const dynamicParams = false;

export function generateStaticParams() {
  return getVisiblePosts().map((post) => ({ slug: post.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).slug;
  const post = getVisiblePosts().find((candidate) => candidate.slug === slug);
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

// Structured data for one Post, so a crawler reads it as an article by this
// person rather than as a page that happens to have a date on it. `<` is
// escaped because the JSON sits inside a <script> element, where a title
// containing `</script>` would otherwise end it.
function blogPostingSchema(post: Post) {
  const url = `${siteIdentity.url}/blog/${post.slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.summary,
    datePublished: post.date,
    url,
    mainEntityOfPage: url,
    keywords: post.tags.length > 0 ? post.tags.join(", ") : undefined,
    author: {
      "@type": "Person",
      name: siteIdentity.name,
      url: siteIdentity.url,
    },
  };
  return JSON.stringify(schema).replace(/</g, "\\u003c");
}

const quietLink =
  "text-foreground/60 hover:text-foreground transition-all duration-300";

export default async function PostPage({ params }: Props) {
  const slug = (await params).slug;
  const posts = getVisiblePosts();
  const post = posts.find((candidate) => candidate.slug === slug);
  if (!post) notFound();
  const { newer, older } = adjacentPosts(posts, post.slug);

  return (
    <>
      <Header sectionBase="/" />
      <main className="flex min-h-screen flex-col">
        <article className="max-w-[650px] w-full mx-auto px-4 md:px-6 pt-6 pb-12 md:pt-10 md:pb-20">
          <Link href="/blog" className={`text-sm ${quietLink}`}>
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
          <footer className="mt-16 border-t border-foreground/10 pt-8 space-y-8">
            {(newer || older) && (
              <nav
                aria-label="More posts"
                className="grid gap-6 sm:grid-cols-2"
              >
                {older ? (
                  <Link href={`/blog/${older.slug}`} className="group block">
                    <span className="text-xs uppercase tracking-wider text-foreground/40">
                      ← Older
                    </span>
                    <span className="mt-1 block text-foreground/80 group-hover:text-foreground transition-colors">
                      {older.title}
                    </span>
                  </Link>
                ) : (
                  <span />
                )}
                {newer && (
                  <Link
                    href={`/blog/${newer.slug}`}
                    className="group block sm:text-right"
                  >
                    <span className="text-xs uppercase tracking-wider text-foreground/40">
                      Newer →
                    </span>
                    <span className="mt-1 block text-foreground/80 group-hover:text-foreground transition-colors">
                      {newer.title}
                    </span>
                  </Link>
                )}
              </nav>
            )}
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <Link href="/blog" className={quietLink}>
                All posts
              </Link>
              <a href={feedPath} className={quietLink}>
                Subscribe via RSS
              </a>
              <Link href="/" className={quietLink}>
                About me
              </Link>
            </div>
          </footer>
        </article>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: blogPostingSchema(post) }}
      />
    </>
  );
}
