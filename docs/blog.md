# Writing and publishing blog posts

This is the reference for anyone — or anything — adding a post to the blog,
including the weekly automated drafting process.

## Where a post goes

One Markdown file per post, in `content/blog/`:

```
content/blog/<slug>.md
```

The filename (without `.md`) is the **slug**, and the slug is the URL:
`content/blog/what-i-learned-about-caching.md` is served at
`/blog/what-i-learned-about-caching`. Slugs are lowercase letters, digits and
single hyphens only (`^[a-z0-9]+(-[a-z0-9]+)*$`); anything else fails the build.
Don't rename a published post's file — that changes its URL.

## Frontmatter

Every post starts with YAML frontmatter:

```markdown
---
title: "What I learned about caching"
date: 2026-12-18
summary: "One or two sentences shown on the blog index and in search results."
tags: [nextjs, caching]
draft: true
---

The post body, in Markdown.
```

| Field | Required | Format |
| --- | --- | --- |
| `title` | Yes | Text. Quote it if it contains a colon. |
| `date` | Yes | `YYYY-MM-DD`. The index sorts by it, newest first. |
| `summary` | Yes | Text, about 1–2 sentences (aim for under ~155 characters). |
| `tags` | No | A list of text, e.g. `[nextjs, testing]`. |
| `draft` | Yes | `true` or `false` — a real boolean, not `"true"` in quotes. |

The body must not be empty. Markdown is GitHub-flavoured (tables, fenced code
blocks). Start body headings at `##`; the page renders the title as the `#`.

A file with a missing or malformed field **fails the build** with a message
naming the file and the field, so a broken post can't ship silently.

## Drafts

**A new post is always written with `draft: true`.** The automated process must
never write `draft: false`.

A draft:

- is not listed on `/blog` in production,
- has no page in a production build — its URL is a 404,
- has no share card in a production build — `/blog/<slug>/opengraph-image`
  is a 404 too,
- is never in `sitemap.xml` or the RSS feed, in any environment.

Drafts **are** shown, marked "Draft — not published", in two places so they can
be reviewed:

- **Vercel preview deployments** — the deployment a pull request (or a push to
  `dev`) gets. Open the preview link from the pull request and go to `/blog`.
- **The local dev server** (`npm run dev`).

This is decided at build time from Vercel's `VERCEL_ENV` variable
(`lib/post.ts`, `draftsVisible`): drafts are shown only when it is `preview`, or
when running `next dev`. Production (`VERCEL_ENV=production`), a local
`npm run build`, and any unknown environment hide them.

## Publishing a draft

1. Open a pull request into `dev` that adds the post with `draft: true`.
2. Review it on the pull request's Vercel preview deployment, and edit as
   needed.
3. When it's ready, change `draft: true` to `draft: false` in the same pull
   request (update `date` to the publish date if you want), and merge it into
   `dev`.
4. The post goes live when `dev` is promoted to `main` by the usual `dev` →
   `main` pull request; Vercel's production deployment then lists it on
   `/blog`, serves `/blog/<slug>`, and adds it to the sitemap.

Unpublishing is the reverse: set `draft: true` (or delete the file) and
promote to `main`.

## What the blog generates for each post

All of this is built from the frontmatter and body at build time; there is
nothing to fill in by hand.

- **RSS feed** at `/blog/rss.xml` (`app/blog/rss.xml/route.ts`, built by
  `lib/rss.ts`). RSS 2.0 with absolute `https://mikepeerawit.com` URLs, one
  item per published Post with its title, summary, date and tags. It reads
  `getPublishedPosts`, like the sitemap, so a Draft is never in it — not even
  on a preview deployment. Every page advertises it with
  `<link rel="alternate" type="application/rss+xml">`, and `/blog` links to it.
- **Share card** (`app/blog/[slug]/opengraph-image.tsx`): a 1200×630 image
  with the title, date, reading time, summary and up to three tags, in the
  same style as the site's own card. Used for Open Graph and Twitter.
- **Reading time**: "X min read", from the body's word count at ~200 words a
  minute, rounded up, at least 1 (`readingMinutes` in `lib/post.ts`). Shown on
  the index and on the post page.
- **Tag filtering** on `/blog`: a pill for each tag used by any visible Post,
  plus "All". Choosing one filters the list in the browser and sets `?tag=`
  in the URL, so a filtered view can be shared. No pills are shown when no
  Post has tags. Tags match exactly, so keep their spelling consistent
  (lowercase, hyphenated, e.g. `ai-agents`).
