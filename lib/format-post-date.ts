// "18 December 2026". UTC, because a Post's date is a calendar day with no
// time attached, and formatting it in a local zone west of UTC would show the
// day before.
export function formatPostDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
