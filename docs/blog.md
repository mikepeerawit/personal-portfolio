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
draft: false
---

The post body, in Markdown.
```

| Field | Required | Format |
| --- | --- | --- |
| `title` | Yes | Text. Quote it if it contains a colon. |
| `date` | Yes | `YYYY-MM-DD`. The index sorts by it, newest first. |
| `order` | No | A whole number. Only for two posts on the same `date`: the higher one is listed as newer. Without it, same-day posts fall back to reverse alphabetical order of their slugs — stable, but arbitrary. |
| `summary` | Yes | Text, about 1–2 sentences (aim for under ~155 characters). |
| `tags` | No | A list of text, e.g. `[nextjs, testing]`. |
| `draft` | Yes | `true` or `false` — a real boolean, not `"true"` in quotes. |

The body must not be empty. Markdown is GitHub-flavoured (tables, fenced code
blocks). Start body headings at `##`; the page renders the title as the `#`.

A file with a missing or malformed field **fails the build** with a message
naming the file and the field, so a broken post can't ship silently.

## Drafts

**A post meant to be published when its pull request is merged is written with
`draft: false`.** That is the normal case for a new post (see
[Publishing a post](#publishing-a-post)).

`draft: true` is still supported, for the rare case where you intentionally
want a hidden post merged onto `main`. A draft:

- is not listed on `/blog` in production,
- has no page in a production build — its URL is a 404,
- has no share card in a production build — `/blog/<slug>/opengraph-image`
  is a 404 too,
- is never in `sitemap.xml` or the RSS feed, in any environment.

Drafts **are** shown, marked "Draft — not published", in two places:

- **Vercel preview deployments** — the deployment a pull request (or a push to
  `dev`) gets. Open the preview link from the pull request and go to `/blog`.
- **The local dev server** (`npm run dev`).

This is decided at build time from Vercel's `VERCEL_ENV` variable
(`lib/post.ts`, `draftsVisible`): drafts are shown only when it is `preview`, or
when running `next dev`. Production (`VERCEL_ENV=production`), a local
`npm run build`, and any unknown environment hide them.

So a post with `draft: true` in a pull request into `main` is **not** published
by merging it: it stays hidden in production until a change setting
`draft: false` reaches `main`.

## Publishing a post

Site code still goes through `dev` → `main`. Blog posts skip `dev`: one post,
one pull request, straight into `main`. Every pull request gets its own Vercel
preview deployment, so that preview is where the post is reviewed; going
through `dev` adds nothing.

1. Create a branch `blog/<slug>` from `main`.
2. Add `content/blog/<slug>.md` with `draft: false`.
3. Open **one** pull request from that branch into `main`.
4. Review the post on the pull request's automatic Vercel preview deployment,
   at `https://<preview>/blog/<slug>`. Push any requested edits to the same
   branch; the preview rebuilds.
5. Publishing is merging that pull request into `main` (or Mike telling
   Grok Bot "publish", and it merges the pull request). Vercel's production
   deployment then lists the post on `/blog`, serves `/blog/<slug>`, and adds
   it to the sitemap and RSS feed.

A post-only pull request changes only files in `content/blog/` (and, if
needed, docs about the blog). Anything that touches code goes through `dev` as
usual.

Unpublishing is a pull request into `main` that sets `draft: true` or deletes
the file.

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
