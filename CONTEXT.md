# Context

Domain glossary for the personal portfolio site. Terms defined here are the
vocabulary to use in code, issues, and reviews — don't drift to synonyms.

## Glossary

### Contact Address

The one email address the site gives out, `contact` at the site's own domain.
It lives in the Site Identity module as two halves and is joined only in the
browser, after hydration, by the Contact section's client component — so the
whole address is never in the static HTML, the RSC payload, or the structured
data a scraper reads. The section offers it as *Copy email*, *Open email app*
and *Show address*, beside the profile links.

There is no contact form and nothing on the site sends mail. The terms
Contact Message and Challenge belonged to the form that was removed; don't
reuse them.

Related: [ADR-0011](docs/adr/0011-contact-is-an-address-assembled-in-the-browser.md).

### Site Identity

Who the site says it is: the **name**, the **role**, the **location**, the
**portrait**, the **description** a search result shows, the **canonical URL**
the site is served from, the **profiles** that are demonstrably this person's,
the **CV**, and the **Contact Address**.

It is one concept rather than a handful of strings because they are read by
surfaces a visitor never sees at the same time — the page itself, the browser
tab, a search result, the card a shared link unfurls into, and the structured
data a crawler reads. Nothing renders those last four beside the page, so a
name or a role changed in one place and not the others goes on being wrong
indefinitely, and looks perfectly correct to whoever changed it.

Defined in exactly one place, `lib/site-identity.ts`, and everything else
derives from it: the hero a visitor reads, the page metadata, the generated
social cards, `robots.txt`, `sitemap.xml`, the `Person` structured data, the
Contact section and the footer. The role is written once and the site cannot
disagree with itself about it.

The **role** is "Runs businesses in Thailand, writes a blog" — a plain
description of what Mike does, deliberately not a job title: the site is a personal one, not a job
application. The blog's title and description live here too, so the index
page, its metadata and the RSS feed agree.

The **canonical URL** is the apex, `https://mikepeerawit.com` — production
serves no `www` host, so this is the site's one address rather than one
spelling of two.

Related: [ADR-0009](docs/adr/0009-the-sites-identity-is-one-module.md),
[ADR-0012](docs/adr/0012-a-personal-site-not-a-job-application.md),
[ADR-0011](docs/adr/0011-contact-is-an-address-assembled-in-the-browser.md).

### Page Outline

The ordered list of sections the single-page site is made of. Each entry is one
**section**: an **id** (the anchor on the page), a **label** (what the nav calls
it), a **heading** (what the visitor reads at the top of the section), and an
**href** derived from the id, and whether the nav links to it (**inNav**).
The six sections are Recent Writing, About, Work Experience, What I'm
Building, Education, and Contact.

A section's heading and its nav label are allowed to differ, and the outline is
where that divergence is declared: the heading defaults to the label, and only
the sections that need it override it — the nav says "Experience" where the
heading says "Work Experience", and "Projects" where it says "What I'm
Building". The default is not duplication to be simplified away; it is what
lets the real divergences stand out.

Recent Writing is the one section the nav leaves out: the nav's Blog link,
which comes first, already leads to every Post.

The outline is defined in exactly one place, `lib/page-outline.ts`, and the
navigation, the sections themselves, and their headings all read from it — a
section's id, name, or heading is never written out by hand a second time.
Renaming a section there changes its nav label, its anchor, and its visible
heading together. Hero is not part of the outline: it has no anchor, no
heading, and the nav does not link to it.

Every section in the outline is rendered inside a Page Section.

Related: [ADR-0002](docs/adr/0002-the-page-outline-owns-section-ids.md),
[ADR-0004](docs/adr/0004-the-page-outline-owns-section-headings.md),
[ADR-0012](docs/adr/0012-a-personal-site-not-a-job-application.md).

### Page Section

The frame every section in the Page Outline shares, and the one place its
markup exists: `components/page-section.tsx`. Given an outline section and a
body, it renders the animated wrapper carrying the anchor **id**, the **scroll
offset** that keeps the sticky header from covering the section just navigated
to, and the section's **heading**. A call site names its section once and
writes no heading, no anchor, and no offset of its own.

It takes the outline section itself rather than an id and a title, so a section
cannot be anchored or titled with something the outline does not know about.

The scroll offset and the header's own height are the same number and have to
stay that way, or in-page navigation lands underneath the header. They are not
two numbers kept in step by hand: both read `--header-height`, declared once
with the other `:root` custom properties. That agreement used to be invisible,
which is the defect this frame exists to close.

Hero is the one section rendered outside a Page Section — it is not in the
outline, so it has no heading and nothing to frame. It uses the animation
wrapper directly, which stays a generic primitive that knows nothing about the
outline.

Related: [ADR-0006](docs/adr/0006-one-component-owns-a-sections-frame.md),
[ADR-0002](docs/adr/0002-the-page-outline-owns-section-ids.md).

### Timeline Item

An entry with a title and description, optionally a subtitle and a date, and
optionally linked and tagged. The date is optional so an entry whose dates are
not known shows none rather than an invented one. Both work experience and education are Timeline Items; projects are not
(they carry a year rather than a date range, and their own links).

One type, `TimelineItem` in `data/types.ts`, describes all of them. Work
experience and education are not separate types — they are the same shape with
different data, and the only field either one uses exclusively today (tags) is
optional on the shared type rather than bolted onto a subtype.

### Timeline Section

A section of the page that is a heading over Timeline Items, in one or more
optionally labelled groups. There are two — Work Experience (the current
businesses, then the engineering background) and Education (one group) — and
both are rendered by the same component, `components/timeline-section.tsx`,
from a Page Outline section plus its groups. It takes no heading: the heading comes from the outline section it
is given, so a call site cannot title a section with something the outline does
not say. Projects looks similar on screen but is not a Timeline Section,
because a Project is not a Timeline Item.

Like every other anchored section, a Timeline Section renders inside a Page
Section — it supplies its list of Timeline Items as the body and does not write
its own heading, anchor, or scroll offset.

Related: [ADR-0003](docs/adr/0003-one-timeline-section-for-experience-and-education.md),
[ADR-0012](docs/adr/0012-a-personal-site-not-a-job-application.md),
[ADR-0004](docs/adr/0004-the-page-outline-owns-section-headings.md),
[ADR-0006](docs/adr/0006-one-component-owns-a-sections-frame.md).

### Post

One blog entry: a Markdown file in `content/blog/<slug>.md` with a **title**,
a **date**, a **summary**, optional **tags**, and a **draft** flag. The file's
name is its **slug** and its URL, `/blog/<slug>`. A file is only a Post once
`lib/post.ts` has parsed it and found it valid; an invalid one fails the build.

A Post is either **published** or a **Draft**. A Draft is visible only on a
Vercel preview deployment and the local dev server — never in production, and
never in the sitemap anywhere. Publishing is merging the Post's single pull
request, with `draft: false`, into `main`. How to write one is in
[docs/blog.md](docs/blog.md).

Related: [ADR-0010](docs/adr/0010-blog-posts-are-markdown-files-and-drafts-are-decided-at-build.md).
