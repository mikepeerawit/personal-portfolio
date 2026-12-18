// A Post: one Markdown file in `content/blog/`, its frontmatter parsed and
// checked. Like a Contact Message, a file is only a Post once it has been
// parsed and found valid — and an invalid one fails the build rather than
// shipping quietly, the rule ADR-0001 set for configuration.
//
// This module is pure: it reads no files and no environment, so the rules for
// what a Post is and who may see a Draft are tested without either. Reading the
// directory is `lib/posts.ts`.

import matter from "gray-matter";

export type Post = {
  slug: string;
  title: string;
  // ISO calendar date, `YYYY-MM-DD`. Kept as a string so sorting is a string
  // comparison and no time zone can move a post to the day before.
  date: string;
  summary: string;
  tags: string[];
  draft: boolean;
  // Whole minutes, at least 1. Derived from the body when the file is parsed,
  // so every surface that shows it agrees.
  readingMinutes: number;
  // The Markdown body, frontmatter removed.
  body: string;
};

// A Post as the index lists it: everything but the body, which is the only
// large field and which a list never shows.
export type PostSummary = Omit<Post, "body">;

export function toPostSummary(post: Post): PostSummary {
  return {
    slug: post.slug,
    title: post.title,
    date: post.date,
    summary: post.summary,
    tags: post.tags,
    draft: post.draft,
    readingMinutes: post.readingMinutes,
  };
}

const WORDS_PER_MINUTE = 200;

// Minutes to read a Markdown body at ~200 words a minute, rounded up, never
// less than 1. A "word" is a whitespace-separated run containing a letter or
// digit, so Markdown punctuation on its own (`##`, `-`, `---`, fences) is not
// counted while words inside code blocks are — a reader still reads those.
export function readingMinutes(markdown: string): number {
  const words = markdown
    .split(/\s+/)
    .filter((token) => /[\p{L}\p{N}]/u.test(token)).length;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}

export function formatReadingTime(minutes: number): string {
  return `${minutes} min read`;
}

// A slug is the filename without `.md`, and it becomes the URL. Restricted so
// the URL never needs escaping and a stray file cannot become a strange route.
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;

export class InvalidPostError extends Error {
  constructor(slug: string, problem: string) {
    super(`content/blog/${slug}.md: ${problem}`);
    this.name = "InvalidPostError";
  }
}

function requireText(slug: string, data: Record<string, unknown>, key: string) {
  const value = data[key];
  if (typeof value !== "string" || value.trim() === "") {
    throw new InvalidPostError(slug, `\`${key}\` is required and must be text`);
  }
  return value.trim();
}

// YAML reads an unquoted `2026-12-18` as a Date at midnight UTC; a quoted one
// arrives as a string. Both are accepted and both become the same string.
function readDate(slug: string, value: unknown): string {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  if (typeof value === "string" && DATE.test(value.trim())) {
    const date = value.trim();
    if (!Number.isNaN(new Date(`${date}T00:00:00Z`).getTime())) return date;
  }
  throw new InvalidPostError(slug, "`date` is required, as YYYY-MM-DD");
}

export function parsePost(slug: string, raw: string): Post {
  if (!SLUG.test(slug)) {
    throw new InvalidPostError(
      slug,
      "the filename must be lowercase letters, digits and single hyphens",
    );
  }

  const { data, content } = matter(raw);

  // Required, and only a real boolean will do. A post with no draft field, or
  // `draft: "false"` as a string, is refused rather than guessed at: guessing
  // wrong in one direction publishes something Mike has not reviewed.
  if (typeof data.draft !== "boolean") {
    throw new InvalidPostError(slug, "`draft` is required: true or false");
  }

  const tags = data.tags ?? [];
  if (
    !Array.isArray(tags) ||
    !tags.every((tag) => typeof tag === "string" && tag.trim() !== "")
  ) {
    throw new InvalidPostError(slug, "`tags` must be a list of text");
  }

  if (content.trim() === "") {
    throw new InvalidPostError(slug, "the post has no body");
  }

  return {
    slug,
    title: requireText(slug, data, "title"),
    date: readDate(slug, data.date),
    summary: requireText(slug, data, "summary"),
    tags: tags.map((tag: string) => tag.trim()),
    draft: data.draft,
    readingMinutes: readingMinutes(content),
    body: content,
  };
}

// Whether this build may show Drafts. True only for a local dev server and for
// a Vercel preview deployment; everything else — production, a plain local
// `next build`, an unknown environment — hides them. It fails closed: a
// missing or unexpected value is treated as production.
//
// Decided at build time. A production build never generates a Draft's page at
// all, so there is nothing at its URL to reach.
export function draftsVisible(env: {
  NODE_ENV?: string;
  VERCEL_ENV?: string;
}): boolean {
  if (env.VERCEL_ENV === "production") return false;
  return env.VERCEL_ENV === "preview" || env.NODE_ENV === "development";
}

// The Posts a build shows, newest first. Ties break on slug so the order is
// stable between builds.
export function visiblePosts(posts: readonly Post[], showDrafts: boolean) {
  return posts
    .filter((post) => showDrafts || !post.draft)
    .sort((a, b) =>
      a.date === b.date
        ? a.slug.localeCompare(b.slug)
        : b.date.localeCompare(a.date),
    );
}

// Published Posts only, whatever the environment. The sitemap uses this: a
// preview deployment's sitemap must not advertise a Draft either.
export function publishedPosts(posts: readonly Post[]) {
  return visiblePosts(posts, false);
}
