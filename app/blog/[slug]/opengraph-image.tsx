import { notFound } from "next/navigation";
import { ImageResponse } from "next/og";
import { formatPostDate } from "@/lib/format-post-date";
import { formatReadingTime } from "@/lib/post";
import { getVisiblePost, getVisiblePosts } from "@/lib/posts";
import { siteIdentity } from "@/lib/site-identity";

// The card a link to one Post unfurls into, in the same black-and-grey type
// as the site's own card (`app/opengraph-image.tsx`). Generated at build for
// exactly the slugs the post page has: in a production build Drafts are not
// among them, so a Draft's card is a 404 like its page, and no title or
// summary of an unpublished Post can leak through a share preview.
export const dynamicParams = false;

export function generateStaticParams() {
  return getVisiblePosts().map((post) => ({ slug: post.slug }));
}

export const alt = `A post by ${siteIdentity.name}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The site's own colours, as literals: satori never sees the stylesheet.
const FOREGROUND = "#fafafa";
const MUTED = "#999999";
const DIM = "#666666";

// Long titles step down rather than overflow the card.
function titleSize(title: string) {
  if (title.length > 90) return 48;
  if (title.length > 55) return 56;
  return 64;
}

type Props = { params: Promise<{ slug: string }> };

export default async function PostOpengraphImage({ params }: Props) {
  const post = getVisiblePost((await params).slug);
  if (!post) notFound();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#000000",
          color: FOREGROUND,
          padding: 80,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 26, color: DIM }}>
            {`${formatPostDate(post.date)}  ·  ${formatReadingTime(post.readingMinutes)}`}
          </div>
          <div
            style={{
              fontSize: titleSize(post.title),
              letterSpacing: "-0.02em",
              lineHeight: 1.15,
              marginTop: 28,
            }}
          >
            {post.title}
          </div>
          <div
            style={{
              fontSize: 30,
              color: MUTED,
              lineHeight: 1.4,
              marginTop: 28,
              // satori honours line clamping only with these together.
              display: "block",
              lineClamp: 3,
              overflow: "hidden",
            }}
          >
            {post.summary}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            fontSize: 24,
            color: DIM,
          }}
        >
          <div style={{ display: "flex", gap: 12, overflow: "hidden" }}>
            {post.tags.slice(0, 3).map((tag) => (
              <div
                key={tag}
                style={{
                  display: "flex",
                  border: `1px solid ${DIM}`,
                  borderRadius: 8,
                  padding: "4px 14px",
                  fontSize: 22,
                }}
              >
                {tag}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", flexShrink: 0, marginLeft: 32 }}>
            {`${siteIdentity.url.replace("https://", "")}/blog`}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
