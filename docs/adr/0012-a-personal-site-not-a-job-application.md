# ADR-0012: A personal site, not a job application

- **Status:** Accepted
- **Date:** 2026-12-18
- **Amends:** [ADR-0002](0002-the-page-outline-owns-section-ids.md),
  [ADR-0004](0004-the-page-outline-owns-section-headings.md),
  [ADR-0003](0003-one-timeline-section-for-experience-and-education.md) and
  [ADR-0009](0009-the-sites-identity-is-one-module.md) as described below. Their
  core decisions — one outline, one identity module, one Timeline Section —
  stand.

## Context

The site was framed as a developer's portfolio: "Full Stack Developer" as the
role, a Download CV button as the hero's main action, three 2024 tutorial
projects. Mike now runs businesses (Taihue International Medical, SET
Industries) and writes a weekly blog. The site is for people who want to
follow him and for opportunities that find him — not a job application.

## Decision

- **Identity (amends ADR-0009).** `siteIdentity.role` is "Runs businesses
  in Thailand, writes a blog" — a plain description, not a job title Mike has
  not claimed. Because it is a sentence rather than a title, the browser title
  is the name alone and the `Person` data carries no `jobTitle`; the hero and
  the social card still show it under the name. `profiles` (GitHub, and the LinkedIn profile Mike's own CV links to)
  feeds both the Contact section and `sameAs`. The CV path lives in the
  identity module too. The blog's intro, metadata description and RSS channel
  description are one string, `blogDescription`.
- **Outline (amends ADR-0002 and ADR-0004).** A `writing` section (heading
  "Recent Writing") sits first, right under the Hero. Outline entries gain
  `inNav`; Recent Writing is the one section the nav leaves out, because the
  Blog link — now first in the nav — already leads there. More headings now
  diverge from their label (Recent Writing, Work Experience, What I'm
  Building); the default-to-label rule is unchanged.
- **Timeline (amends ADR-0003).** A Timeline Section renders one or more
  *groups* of Timeline Items, optionally labelled, plus trailing content. Work
  Experience is the businesses, then "Engineering background", then a subtle
  CV link; Education is one group. `date` and `subtitle` are optional on a
  Timeline Item, so an entry with no known dates shows none rather than an
  invented one.
- **Hero.** Two actions: *Read the blog* and *Get in touch*. The CV is no
  longer a headline action.
- **Animation.** `AnimatedSection` renders visible on the server and before
  hydration; only sections still below the fold are hidden after hydration and
  faded in on scroll, and never under `prefers-reduced-motion`. Framer Motion
  is no longer needed and is removed.

## Consequences

- Changing how Mike describes himself is still a one-line edit in
  `lib/site-identity.ts`.
- The page outline tests now pin six sections and which ones stay out of the
  nav.
- No dates are shown for the businesses until real ones are added to
  `data/constants/experience-data.ts`.
