import { describe, expect, it } from "vitest";
import {
  draftsVisible,
  InvalidPostError,
  parsePost,
  publishedPosts,
  visiblePosts,
  type Post,
} from "@/lib/post";

const file = (frontmatter: string, body = "Hello.\n") =>
  `---\n${frontmatter}\n---\n${body}`;

const valid = file(
  [
    "title: A title",
    "date: 2026-12-18",
    "summary: A summary.",
    "tags: [next, testing]",
    "draft: true",
  ].join("\n"),
);

describe("parsePost", () => {
  it("reads every field", () => {
    expect(parsePost("a-title", valid)).toEqual({
      slug: "a-title",
      title: "A title",
      date: "2026-12-18",
      summary: "A summary.",
      tags: ["next", "testing"],
      draft: true,
      body: "Hello.\n",
    });
  });

  it("accepts a quoted date and no tags", () => {
    const post = parsePost(
      "x",
      file('title: T\ndate: "2026-01-02"\nsummary: S\ndraft: false'),
    );
    expect(post.date).toBe("2026-01-02");
    expect(post.tags).toEqual([]);
    expect(post.draft).toBe(false);
  });

  it.each([
    ["missing draft", "title: T\ndate: 2026-01-02\nsummary: S"],
    ["draft as text", 'title: T\ndate: 2026-01-02\nsummary: S\ndraft: "false"'],
    ["missing title", "date: 2026-01-02\nsummary: S\ndraft: true"],
    ["missing summary", "title: T\ndate: 2026-01-02\ndraft: true"],
    ["missing date", "title: T\nsummary: S\ndraft: true"],
    ["bad date", "title: T\ndate: 18/12/2026\nsummary: S\ndraft: true"],
    ["tags not a list", "title: T\ndate: 2026-01-02\nsummary: S\ntags: x\ndraft: true"],
  ])("refuses %s", (_, frontmatter) => {
    expect(() => parsePost("x", file(frontmatter))).toThrow(InvalidPostError);
  });

  it("refuses an empty body", () => {
    expect(() => parsePost("x", file("title: T\ndate: 2026-01-02\nsummary: S\ndraft: true", "\n"))).toThrow(
      InvalidPostError,
    );
  });

  it.each(["Upper", "with space", "under_score", "-lead", "trail-", "a--b"])(
    "refuses the slug %j",
    (slug) => {
      expect(() => parsePost(slug, valid)).toThrow(InvalidPostError);
    },
  );
});

describe("draftsVisible", () => {
  it("hides drafts in production", () => {
    expect(draftsVisible({ NODE_ENV: "production", VERCEL_ENV: "production" })).toBe(false);
  });

  it("hides drafts in a plain local build", () => {
    expect(draftsVisible({ NODE_ENV: "production" })).toBe(false);
  });

  it("hides drafts for an unknown Vercel environment", () => {
    expect(draftsVisible({ NODE_ENV: "production", VERCEL_ENV: "staging" })).toBe(false);
  });

  it("shows drafts on a Vercel preview deployment", () => {
    expect(draftsVisible({ NODE_ENV: "production", VERCEL_ENV: "preview" })).toBe(true);
  });

  it("shows drafts on the local dev server", () => {
    expect(draftsVisible({ NODE_ENV: "development" })).toBe(true);
  });

  it("never shows drafts when Vercel says production", () => {
    expect(draftsVisible({ NODE_ENV: "development", VERCEL_ENV: "production" })).toBe(false);
  });
});

const post = (slug: string, date: string, draft: boolean): Post => ({
  slug,
  title: slug,
  date,
  summary: "s",
  tags: [],
  draft,
  body: "b",
});

describe("visiblePosts and publishedPosts", () => {
  const posts = [
    post("old", "2026-01-01", false),
    post("draft", "2026-12-01", true),
    post("new-b", "2026-06-01", false),
    post("new-a", "2026-06-01", false),
  ];

  it("lists published posts newest first, ties by slug", () => {
    expect(visiblePosts(posts, false).map((p) => p.slug)).toEqual([
      "new-a",
      "new-b",
      "old",
    ]);
  });

  it("includes drafts only when asked", () => {
    expect(visiblePosts(posts, true).map((p) => p.slug)).toContain("draft");
  });

  it("publishedPosts never includes drafts", () => {
    expect(publishedPosts(posts).some((p) => p.draft)).toBe(false);
  });
});
