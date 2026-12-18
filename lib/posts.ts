// Reads `content/blog/` at build time. Server-only: it touches the filesystem,
// and every page that calls it is statically generated.

import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";
import {
  draftsVisible,
  parsePost,
  publishedPosts,
  visiblePosts,
  type Post,
} from "@/lib/post";

const POSTS_DIR = path.join(process.cwd(), "content", "blog");

function readAllPosts(): Post[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith(".md"))
    .map((file) =>
      parsePost(
        file.slice(0, -".md".length),
        fs.readFileSync(path.join(POSTS_DIR, file), "utf8"),
      ),
    );
}

const showDrafts = draftsVisible(process.env);

// Every Post this build shows, newest first. Drafts are included only where
// `draftsVisible` allows — never in production.
export function getVisiblePosts(): Post[] {
  return visiblePosts(readAllPosts(), showDrafts);
}

// Published Posts only, in every environment. For the sitemap.
export function getPublishedPosts(): Post[] {
  return publishedPosts(readAllPosts());
}

export function getVisiblePost(slug: string): Post | undefined {
  return getVisiblePosts().find((post) => post.slug === slug);
}

// Posts are written in this repository and reviewed before they are merged, so
// their HTML is trusted the same way the site's own components are.
export function renderPostBody(post: Post): string {
  return marked.parse(post.body, { async: false, gfm: true });
}
