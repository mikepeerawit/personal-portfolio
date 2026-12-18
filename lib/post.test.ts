import { describe, expect, it } from "vitest";
import {
  adjacentPosts,
  draftsVisible,
  InvalidPostError,
  parsePost,
  formatReadingTime,
  publishedPosts,
  readingMinutes,
  toPostSummary,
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
      order: 0,
      summary: "A summary.",
      tags: ["next", "testing"],
      draft: true,
      readingMinutes: 1,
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
    ["order not a whole number", "title: T\ndate: 2026-01-02\nsummary: S\norder: 1.5\ndraft: true"],
    ["order as text", 'title: T\ndate: 2026-01-02\nsummary: S\norder: "2"\ndraft: true'],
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

const post = (slug: string, date: string, draft: boolean, order = 0): Post => ({
  slug,
  title: slug,
  date,
  order,
  summary: "s",
  tags: [],
  draft,
  readingMinutes: 1,
  body: "b",
});

it("reads an optional order", () => {
  expect(
    parsePost("x", file("title: T\ndate: 2026-01-02\nsummary: S\norder: 2\ndraft: false")).order,
  ).toBe(2);
});

describe("visiblePosts and publishedPosts", () => {
  const posts = [
    post("old", "2026-01-01", false),
    post("draft", "2026-12-01", true),
    post("new-b", "2026-06-01", false),
    post("new-a", "2026-06-01", false),
  ];

  it("lists published posts newest first, same-day ties by reverse slug", () => {
    expect(visiblePosts(posts, false).map((p) => p.slug)).toEqual([
      "new-b",
      "new-a",
      "old",
    ]);
  });

  it("puts a same-day travel post above the Mac Studio post with no order set", () => {
    const sameDay = [
      post("mac-studio-always-on-ai-agent-machine", "2026-12-18", false),
      post("traveling-a-week-without-a-laptop", "2026-12-18", false),
    ];
    expect(visiblePosts(sameDay, false).map((p) => p.slug)).toEqual([
      "traveling-a-week-without-a-laptop",
      "mac-studio-always-on-ai-agent-machine",
    ]);
  });

  it("lets a higher order win a same-day tie, whatever the slugs", () => {
    const sameDay = [
      post("zebra", "2026-12-18", false),
      post("apple", "2026-12-18", false, 1),
    ];
    expect(visiblePosts(sameDay, false).map((p) => p.slug)).toEqual([
      "apple",
      "zebra",
    ]);
  });

  it("never lets order outrank a newer date", () => {
    const mixed = [
      post("older", "2026-01-01", false, 99),
      post("newer", "2026-01-02", false),
    ];
    expect(visiblePosts(mixed, false).map((p) => p.slug)).toEqual([
      "newer",
      "older",
    ]);
  });

  it("includes drafts only when asked", () => {
    expect(visiblePosts(posts, true).map((p) => p.slug)).toContain("draft");
  });

  it("publishedPosts never includes drafts", () => {
    expect(publishedPosts(posts).some((p) => p.draft)).toBe(false);
  });
});

describe("adjacentPosts", () => {
  const list = [post("c", "2026-03-01", false), post("b", "2026-02-01", false), post("a", "2026-01-01", false)];

  it("finds the newer and older neighbours", () => {
    const { newer, older } = adjacentPosts(list, "b");
    expect(newer?.slug).toBe("c");
    expect(older?.slug).toBe("a");
  });

  it("has no newer post at the top and no older one at the bottom", () => {
    expect(adjacentPosts(list, "c").newer).toBeUndefined();
    expect(adjacentPosts(list, "a").older).toBeUndefined();
  });

  it("returns nothing for an unknown slug", () => {
    expect(adjacentPosts(list, "zzz")).toEqual({});
  });
});

describe("readingMinutes", () => {
  const words = (n: number) => Array.from({ length: n }, () => "word").join(" ");

  it("is at least one minute, even for a tiny or empty body", () => {
    expect(readingMinutes("")).toBe(1);
    expect(readingMinutes("Hello.")).toBe(1);
  });

  it("reads about 200 words a minute, rounding up", () => {
    expect(readingMinutes(words(200))).toBe(1);
    expect(readingMinutes(words(201))).toBe(2);
    expect(readingMinutes(words(1000))).toBe(5);
  });

  it("does not count Markdown punctuation as words", () => {
    const markup = Array.from({ length: 300 }, () => "## - --- > ```").join("\n");
    expect(readingMinutes(`${markup}\n${words(200)}`)).toBe(1);
  });

  it("is set when a file is parsed", () => {
    const post = parsePost(
      "long",
      file("title: T\ndate: 2026-01-02\nsummary: S\ndraft: false", words(450)),
    );
    expect(post.readingMinutes).toBe(3);
  });

  it("formats as 'X min read'", () => {
    expect(formatReadingTime(4)).toBe("4 min read");
  });
});

describe("toPostSummary", () => {
  it("drops the body and keeps everything else", () => {
    const summary = toPostSummary(post("a", "2026-01-01", false));
    expect(summary).not.toHaveProperty("body");
    expect(summary).toMatchObject({ slug: "a", readingMinutes: 1 });
  });
});
