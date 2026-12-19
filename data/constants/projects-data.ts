import { Project } from "../types";

export const projects: Project[] = [
  {
    title: "This site and blog",
    description:
      "The site you're on. Posts are plain Markdown files in the repo, and there's an RSS feed if you want one.",
    tags: ["Next.js", "TypeScript", "Markdown"],
    links: [{ label: "Read the blog", href: "/blog" }],
  },
  {
    title: "Mac Studio home server",
    description:
      "A Mac Studio at home with no screen attached. It runs my scripts and automations, so my laptop stays free for everything else.",
    tags: ["macOS", "Home server", "Remote desktop"],
    links: [
      {
        label: "How I set it up",
        href: "/blog/mac-studio-always-on-ai-agent-machine",
      },
    ],
  },
];
