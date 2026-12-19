# personal-portfolio

The source of my personal site — a home page about what I work on, what I'm
building and how to reach me, and a blog.

Next.js 15 (App Router) and React 19 in TypeScript, styled with Tailwind CSS v4
over shadcn/ui primitives. Vercel deploys it.

## Getting started

```bash
npm install
npm run dev
```

No environment variables are needed: nothing on the site sends mail or talks
to a third-party service at runtime.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server on [localhost:3000](http://localhost:3000), Turbopack. |
| `npm run build` | Production build. |
| `npm start` | Serve a build. |
| `npm run lint` | ESLint, warnings are errors. |
| `npm run typecheck` | `tsc --noEmit` over everything, tests included. |
| `npm test` | Vitest in watch mode. |
| `npm run test:run` | Vitest once — what CI runs. |

CI runs lint, the typecheck and the test suite on every pull request.

## How it's put together

One page, `app/page.tsx`, made of sections. The sections are not written out
there by hand: `lib/page-outline.ts` is the single list of what the page
contains, and the navigation, the anchors, and the visible headings all read
from it. Renaming a section in one place renames it everywhere.

The blog lives at `/blog`: one Markdown file per post in `content/blog/`.
Drafts show only on Vercel preview deployments and the dev server, never in
production. How to write and publish a post is in [docs/blog.md](docs/blog.md).

There is no contact form. The Contact section offers the address through a
small client component that assembles it in the browser, so the full address
is never in the served HTML — see
[ADR-0011](docs/adr/0011-contact-is-an-address-assembled-in-the-browser.md).

Before changing any of that, read **[CONTEXT.md](CONTEXT.md)**. It defines the
vocabulary this codebase uses — Site Identity, Contact Address, Page Outline,
Page Section, Timeline Item, Timeline Section, Post — and the terms mean
specific things in the code and in review.

## Branches

`main` is production. A ruleset requires every change to arrive by pull
request; direct pushes, force pushes, and deletion are blocked.

`dev` is the integration branch and the repo's default. Branch from `dev` and
open pull requests against `dev`. Promoting to production is a `dev` → `main`
pull request.

Exception: a blog post pull request that only adds or edits
`content/blog/*.md` branches from `main` and targets `main` — see
[docs/blog.md](docs/blog.md).

## Documentation

| Where | What |
| --- | --- |
| [CONTEXT.md](CONTEXT.md) | The domain glossary. Start here. |
| [docs/adr/](docs/adr/) | Why the design is what it is — the decisions and their costs. |
| [CLAUDE.md](CLAUDE.md) | The entry point for agents. |
