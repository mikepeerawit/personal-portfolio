# ADR-0010: Blog Posts are Markdown files, and Drafts are decided at build time

- **Status:** Accepted
- **Date:** 2026-12-18

## Context

The site gains a blog: a weekly post, drafted by an automated process and
reviewed by Mike before it goes live. Two requirements shape it. A post has to
be something an automated process can write as a file and open a pull request
with. And a Draft must never be visible on production — not listed, not
reachable by URL, not in the sitemap — while still being reviewable somewhere
without building authentication.

## Decision

A **Post** is one Markdown file in `content/blog/<slug>.md` with YAML
frontmatter (`title`, `date`, `summary`, optional `tags`, required `draft`).
`lib/post.ts` parses and validates it, purely; `lib/posts.ts` reads the
directory and renders Markdown to HTML. `docs/blog.md` is the authoring guide.

Whether a build shows Drafts is decided once, at build time, by
`draftsVisible` in `lib/post.ts`: only a Vercel preview deployment
(`VERCEL_ENV=preview`) or `next dev`. Everything else hides them, and
`VERCEL_ENV=production` always hides them. The post route sets
`dynamicParams = false` and generates only visible slugs, so in production a
Draft has no page at all rather than a page that checks a flag at request time.
The sitemap reads published Posts only, in every environment.

Supporting decisions:

- **`draft` is required, and must be a boolean.** A missing field or the string
  `"false"` fails the build. Defaulting either way is a guess, and guessing
  "published" puts unreviewed text on the site.
- **Invalid posts fail the build**, the rule ADR-0001 set for configuration.
- **Two small dependencies**: `gray-matter` for frontmatter and `marked` for
  Markdown. YAML and Markdown are not worth hand-rolling, unlike the single
  contact schema ADR-0001 kept dependency-free; both run only at build time on
  the server and ship nothing to the browser.
- **Rendered HTML is trusted.** Posts arrive through reviewed pull requests, as
  the site's own components do, so the HTML is not sanitised.
- **Prose is styled with a `.post-body` block in `globals.css`**, not the
  Tailwind typography plugin — one page does not warrant a plugin.
- **The Blog is not in the Page Outline.** The outline is the list of anchored
  sections on the home page (ADR-0002); the Blog is a separate route. The
  header appends a Blog link after the outline, and blog pages prefix the
  outline's `#id` hrefs with `/` so they lead back to the home page.
- **The sitemap lists more than one URL now.** ADR-0009 said the sitemap lists
  one URL because the site was one page; that reasoning still holds for the
  outline's anchors, but `/blog` and each published Post are real documents.
- **No RSS feed** yet. If one is added it must read published Posts only.

## Consequences

- A Draft's preview URL is public to anyone who has the preview link, unless
  Vercel Deployment Protection is on. Previews already carry
  `X-Robots-Tag: noindex`, and Draft pages also set `robots: noindex`. If that
  exposure is ever unacceptable, make `draftsVisible` return `false` for
  `preview` and review drafts with `npm run dev` instead.
- Publishing is a one-line change, `draft: false`, that reaches production only
  through the normal `dev` → `main` promotion.

## Note (2026-12-18)

The publishing workflow has since changed: a Post now reaches production
through a single pull request from a `blog/<slug>` branch straight into
`main`, not through the `dev` → `main` promotion. Site code still goes through
`dev`. See [docs/blog.md](../blog.md).
