// Tag filtering for the blog index. Pure, so the rules are tested without a
// browser: which tags exist, which Posts a tag selects, and how a `?tag=` value
// from the URL is read.

type Tagged = { tags: readonly string[] };

// Every tag used by at least one of these Posts, once each, alphabetical
// (case-insensitively). Empty when no Post has tags — the index then shows no
// filter at all.
export function tagsOf(posts: readonly Tagged[]): string[] {
  return [...new Set(posts.flatMap((post) => post.tags))].sort((a, b) =>
    a.localeCompare(b, "en", { sensitivity: "base" }),
  );
}

// The Posts carrying `tag`, in their existing order. `null` is "All".
export function filterByTag<T extends Tagged>(
  posts: readonly T[],
  tag: string | null,
): T[] {
  return tag === null
    ? [...posts]
    : posts.filter((post) => post.tags.includes(tag));
}

// The selected tag a `?tag=` value names, or `null` for "All". A value that
// matches no known tag — a stale link, a typo — is read as "All" rather than
// showing an empty list.
export function selectedTag(
  value: string | null | undefined,
  tags: readonly string[],
): string | null {
  return value && tags.includes(value) ? value : null;
}
