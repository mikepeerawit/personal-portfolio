# ADR-0011: Contact is an address assembled in the browser, not a form

- **Status:** Accepted
- **Date:** 2026-12-18
- **Supersedes:** [ADR-0001](0001-contact-message-intake-is-one-module.md),
  [ADR-0007](0007-the-contact-wire-is-one-shape-read-by-kind.md) and
  [ADR-0008](0008-bot-submissions-are-refused-at-the-form.md) in full — the
  contact form they describe no longer exists.
  ([ADR-0005](0005-contact-form-spam-is-classified-not-throttled.md) was
  already superseded by ADR-0008.)
- **Amends:** [ADR-0009](0009-the-sites-identity-is-one-module.md) — the
  contact address stays in the Site Identity module but is no longer published
  in the `Person` structured data.

## Context

The contact section was a form: a Contact Message validated in the browser and
on the server, a Cloudflare Turnstile Challenge, and an SMTP send through Zoho
(`lib/mailer.ts`, `app/api/contact/route.ts`, `lib/contact-message.ts`,
`lib/contact-wire.ts`, `lib/challenge-*.ts`, `lib/turnstile.ts`). It worked,
and four ADRs record how carefully. It also cost five environment variables, a
build that refused to start without them, a third-party script in the page,
and a dependency (`nodemailer`) on the server path — for a personal site whose
owner now wants people to follow along and reach him, not to fill in a form.

Mike chose a plain contact block instead: the address, GitHub and LinkedIn.
His one worry was spam from scrapers harvesting a `mailto:` out of the HTML.

## Decision

- **No form, no server.** The Contact section shows a short line, three
  buttons — *Copy email*, *Open email app*, *Show address* — and the profile
  links. The mailer, the API route, the Contact Message, contact wire,
  Challenge and Turnstile modules, their tests, `scripts/setup-turnstile.sh`,
  the Turnstile check in `next.config.ts`, the contact-pipeline runbook and
  `nodemailer` are removed.
- **The full address never appears in served HTML or the RSC payload.**
  `siteIdentity.email` holds it as two halves (`user`, `domain`), and
  `contactAddress()` joins them. Only the client component
  `components/contact-email.tsx` calls it, and only in an effect after
  hydration; nothing passes the address as a prop (props are serialised into
  the RSC payload) and nothing joins it during a server render.
- **The `Person` JSON-LD has no `email`.** Structured data is served in every
  page's HTML; publishing the address there would undo the point. The
  identity module remains the one source of truth for the address — it is
  simply not given to that surface.
- **Verified against the build**: no file under `.next/` (prerendered HTML,
  `.rsc`, server and static chunks) contains the joined address.

## Consequences

- Nothing on the site sends mail; there are no secrets to configure and
  `npm run dev` / `npm run build` need no environment.
- A visitor without JavaScript cannot see the address; a `<noscript>` line
  points them at the profile links instead.
- This raises the bar only against scrapers that read HTML. A scraper that runs
  JavaScript and clicks *Show address* gets it. That is accepted: the goal is
  to stay out of the cheap harvests, not to hide the address from people.
- Spam that does arrive lands in the mailbox unfiltered; there is no longer a
  Challenge in front of it. If that becomes a problem, revisit — with the
  ADR-0005 corpus as the evidence to start from.
