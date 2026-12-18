---
title: "Example post: how a blog post is put together"
date: 2026-12-18
summary: "An example draft that shows the post format. It is not a real post and is never published."
tags: [example]
draft: true
---

> **This is an example post.** It exists to show the format and to check that
> drafts stay hidden in production. It is a draft and should stay one; delete
> it once a real post exists.

Each post is one Markdown file in `content/blog/`. The filename is the URL, so
this file, `example-post.md`, would be served at `/blog/example-post` if it
were ever published.

## What Markdown can do here

Paragraphs, **bold**, *italic*, [links](https://nextjs.org), and `inline code`
all work, as do lists:

- one thing learned
- another thing learned

1. a first step
2. a second step

Code blocks keep their formatting:

```ts
export function add(a: number, b: number): number {
  return a + b;
}
```

## Publishing

A post goes live only when its frontmatter says `draft: false` and that change
is merged into `main`. See `docs/blog.md`.
