import { describe, expect, it } from "vitest";
import { filterByTag, selectedTag, tagsOf } from "@/lib/post-tags";

const p = (slug: string, tags: string[]) => ({ slug, tags });

describe("tagsOf", () => {
  it("lists each tag once, alphabetically regardless of case", () => {
    expect(
      tagsOf([p("a", ["nextjs", "AI"]), p("b", ["ai", "nextjs", "Caching"])]),
    ).toEqual(["AI", "ai", "Caching", "nextjs"]);
  });

  it("is empty with no posts, or when no post has tags", () => {
    expect(tagsOf([])).toEqual([]);
    expect(tagsOf([p("a", []), p("b", [])])).toEqual([]);
  });
});

describe("filterByTag", () => {
  const posts = [p("a", ["x"]), p("b", ["y"]), p("c", ["x", "y"]), p("d", [])];

  it("returns every post, in order, for All", () => {
    expect(filterByTag(posts, null).map((x) => x.slug)).toEqual(["a", "b", "c", "d"]);
  });

  it("keeps only posts with the tag, in order", () => {
    expect(filterByTag(posts, "x").map((x) => x.slug)).toEqual(["a", "c"]);
    expect(filterByTag(posts, "y").map((x) => x.slug)).toEqual(["b", "c"]);
  });

  it("works with zero posts and with one", () => {
    expect(filterByTag([], "x")).toEqual([]);
    expect(filterByTag([p("only", ["x"])], "x").map((x) => x.slug)).toEqual(["only"]);
    expect(filterByTag([p("only", [])], null).map((x) => x.slug)).toEqual(["only"]);
  });
});

describe("selectedTag", () => {
  const tags = ["ai", "nextjs"];

  it("reads a known tag from the URL", () => {
    expect(selectedTag("ai", tags)).toBe("ai");
  });

  it("reads a missing, empty or unknown value as All", () => {
    expect(selectedTag(null, tags)).toBeNull();
    expect(selectedTag(undefined, tags)).toBeNull();
    expect(selectedTag("", tags)).toBeNull();
    expect(selectedTag("rust", tags)).toBeNull();
  });
});
