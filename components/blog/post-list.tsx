"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import PostMeta from "@/components/blog/post-meta";
import type { PostSummary } from "@/lib/post";
import { filterByTag, selectedTag, tagsOf } from "@/lib/post-tags";
import { cn } from "@/lib/utils";

// The blog index's list, with a row of tag pills that narrow it. The page is
// static, so every Post is in the HTML and filtering happens in the browser.
// The selected tag is mirrored to `?tag=` so a filtered view can be linked to;
// it is read after hydration rather than with `useSearchParams`, which would
// take the whole list out of the static HTML.
const PostList = ({ posts }: { posts: PostSummary[] }) => {
  const tags = tagsOf(posts);
  const [tag, setTag] = useState<string | null>(null);

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("tag");
    setTag(selectedTag(fromUrl, tagsOf(posts)));
  }, [posts]);

  const choose = (next: string | null) => {
    setTag(next);
    const url = new URL(window.location.href);
    if (next === null) url.searchParams.delete("tag");
    else url.searchParams.set("tag", next);
    window.history.replaceState(window.history.state, "", url);
  };

  if (posts.length === 0) {
    return <p className="text-muted-foreground">No posts yet.</p>;
  }

  const shown = filterByTag(posts, tag);

  return (
    <>
      {tags.length > 0 && (
        <div
          role="group"
          aria-label="Filter posts by tag"
          className="flex flex-wrap gap-1.5 mb-10"
        >
          {[null, ...tags].map((option) => {
            const pressed = option === tag;
            return (
              <button
                key={option ?? "\u0000all"}
                type="button"
                aria-pressed={pressed}
                onClick={() => choose(option)}
                className={cn(
                  "rounded-md border px-2 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  pressed
                    ? "border-foreground/60 text-foreground"
                    : "border-muted-foreground/20 text-muted-foreground hover:text-foreground hover:border-muted-foreground/50",
                )}
              >
                {option ?? "All"}
              </button>
            );
          })}
        </div>
      )}
      <ul aria-live="polite">
        {shown.map((post) => (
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
    </>
  );
};

export default PostList;
