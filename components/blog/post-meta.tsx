import { Badge } from "@/components/ui/badge";
import { formatPostDate } from "@/lib/format-post-date";
import { formatReadingTime, type PostSummary } from "@/lib/post";

// The date, reading time, the Draft marker and the tags, as the index and a
// post page both show them. The Draft marker only ever renders where drafts
// are visible at all — a preview deployment or the dev server — so a reviewer
// can tell at a glance which posts are not live yet.
const PostMeta = ({
  post,
  showTags = true,
}: {
  post: PostSummary;
  // The home page's Recent Writing leaves tags out to stay compact.
  showTags?: boolean;
}) => {
  return (
    <div className="flex flex-wrap items-center gap-1.5 text-muted-foreground">
      <time dateTime={post.date}>{formatPostDate(post.date)}</time>
      <span aria-hidden="true">·</span>
      <span className="mr-1.5">{formatReadingTime(post.readingMinutes)}</span>
      {post.draft && (
        <Badge
          variant="outline"
          className="text-xs px-2 py-0.5 border-amber-400/40 text-amber-300"
        >
          Draft — not published
        </Badge>
      )}
      {showTags &&
        post.tags.map((tag) => (
        <Badge
          key={tag}
          variant="outline"
          className="text-xs px-2 py-0.5 border-muted-foreground/20 text-muted-foreground"
        >
          {tag}
        </Badge>
        ))}
    </div>
  );
};

export default PostMeta;
