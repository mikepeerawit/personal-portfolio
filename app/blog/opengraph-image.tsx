import { ImageResponse } from "next/og";
import { blogDescription, blogTitle, siteIdentity } from "@/lib/site-identity";

// The card a link to the blog index unfurls into, in the same black-and-grey
// type as the site's card and each Post's. It reads the blog's title and
// description from the Site Identity module, so it cannot drift from the page.
export const alt = blogTitle;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const FOREGROUND = "#fafafa";
const MUTED = "#999999";
const DIM = "#666666";

export default function BlogOpengraphImage() {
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
          <div style={{ display: "flex", fontSize: 30, color: DIM }}>
            {siteIdentity.name}
          </div>
          <div style={{ fontSize: 88, letterSpacing: "-0.02em", marginTop: 24 }}>
            Blog
          </div>
          <div
            style={{
              fontSize: 36,
              color: MUTED,
              lineHeight: 1.4,
              marginTop: 28,
              maxWidth: 960,
            }}
          >
            {blogDescription}
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "flex-end", fontSize: 24, color: DIM }}>
          {`${siteIdentity.url.replace("https://", "")}/blog`}
        </div>
      </div>
    ),
    size,
  );
}
