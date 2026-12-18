import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/sections/header";
import PostMeta from "@/components/blog/post-meta";
import { getVisiblePosts } from "@/lib/posts";
import { siteIdentity } from "@/lib/site-identity";

const title = `Blog — ${siteIdentity.name}`;
const description = `Notes by ${siteIdentity.name} on things learned while working, and other things worth writing down.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog" },
  openGraph: { title, description, url: "/blog", type: "website" },
  twitter: { title, description },
};

export default function BlogIndex() {
  const posts = getVisiblePosts();

  return (
    <main className="flex min-h-screen flex-col">
      <Header sectionBase="/" />
      <div className="w-full">
        <div className="max-w-[650px] mx-auto px-4 md:px-6 pt-6 pb-12 md:pt-10 md:pb-20">
          <h1 className="text-2xl font-semibold tracking-tight mb-2 pt-4">
            Blog
          </h1>
          <p className="text-muted-foreground mb-10">
            Things I learn while working, and other things worth writing down.
          </p>
          {posts.length === 0 ? (
            <p className="text-muted-foreground">No posts yet.</p>
          ) : (
            <ul>
              {posts.map((post) => (
                <li key={post.slug} className="mb-12 last:mb-0">
                  <PostMeta post={post} />
                  <Link href={`/blog/${post.slug}`} className="group">
                    <h2 className="mt-1 text-lg font-medium text-foreground/90 group-hover:text-foreground transition-colors">
                      {post.title}
                    </h2>
                  </Link>
                  <p className="mt-2 text-muted-foreground">{post.summary}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </main>
  );
}
