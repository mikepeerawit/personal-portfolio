import { Project } from "../types";

export const projects: Project[] = [
  {
    title: "mikepeerawit.com & personal blog",
    description:
      "This site: a personal home and a blog. Posts are Markdown files in the repository, with an RSS feed and a share card generated for every post.",
    tags: ["Next.js", "TypeScript", "Markdown", "RSS"],
    links: [{ label: "Read the blog", href: "/blog" }],
  },
  {
    title: "Always-on Mac Studio AI agent machine",
    description:
      "A headless Mac Studio that runs AI agents around the clock, so my laptop can stay a personal computer.",
    tags: ["AI agents", "macOS", "Remote desktop"],
    links: [
      {
        label: "Read the write-up",
        href: "/blog/mac-studio-always-on-ai-agent-machine",
      },
    ],
  },
];
