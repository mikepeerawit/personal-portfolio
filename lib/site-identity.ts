// Who the site says it is: the name, the role, the place, and the address the
// site is served from. One module because these strings are read by things a
// visitor never sees side by side — the page itself, the browser tab, a search
// result, the card a shared link unfurls into, the structured data a crawler
// reads — and there is no way to notice they have drifted apart. A person who
// changes the role in the hero and not in the metadata sees nothing wrong on
// the page, and every share of the link keeps saying the old one.
//
// The same rule the Page Outline follows, applied to identity rather than
// structure: written down once, derived everywhere else.

const city = "Bangkok";
const country = "Thailand";

export const siteIdentity = {
  name: "Peerawit Chariyawongsiri",

  // What the hero calls the role, so this is what every other surface calls it
  // too. Deliberately not a job title: the site is a personal one — for people
  // who want to follow along and for opportunities that find their way here —
  // rather than a job application, so it says what Mike does, not what he is
  // hired as. Sentence case, because it reads as a phrase under the name.
  role: "Builder, operator and writer",

  city,
  country,
  // ISO 3166-1 alpha-2, for structured data. A crawler will not infer it from
  // the word "Thailand".
  countryCode: "TH",
  // The one form a human reads, on the page and in the social card.
  location: `${city}, ${country}`,

  // Production is served from the apex; there is no `www` host to prefer, so
  // this is the canonical origin rather than one of two spellings of it. No
  // trailing slash — everything below appends a path to it.
  url: "https://mikepeerawit.com",

  // The sentence that appears under the link in a search result and in the
  // preview of a shared one. It is the site's only pitch to someone who has
  // not opened it yet, so it says what is here rather than restating the role
  // the title already carries. Kept under ~155 characters, past which Google
  // truncates it mid-word.
  description:
    "Builder, operator and writer in Bangkok, Thailand. Running a trading business, building side projects, and writing about what I learn along the way.",

  // The one address the site gives out, kept as its two halves and never
  // written out whole in source. A scraper reads the served HTML, so the full
  // address must never reach it: the Contact section's client component joins
  // these in the browser, after hydration, with `contactAddress` below. Any
  // server-rendered surface that interpolated the joined string — a `mailto:`
  // link, structured data, a prop handed to a client component — would put it
  // straight back into the static HTML or the RSC payload. See ADR-0011.
  email: { user: "contact", domain: "mikepeerawit.com" },

  // Profiles that are demonstrably this person's, listed in the Contact section
  // and in the structured data's `sameAs`. Verified rather than complete: the
  // GitHub account is the one this repository lives under, and the LinkedIn
  // profile is the one Mike's own CV (`public/`) links to.
  profiles: [
    { label: "GitHub", url: "https://github.com/mikepeerawit" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/peerawit-chari/" },
  ],

  // The CV, served from `public/`. No longer a headline action — the site is
  // not a job application — but kept available from Experience and the footer.
  cv: "/Peerawit_Chariyawongsiri___CV2025.pdf",

  // The portrait, served from `public/`. Named here because three surfaces
  // want it — the hero, the social card, and the structured data — and only
  // the first of them is looking at the page when it breaks.
  portrait: "/profile-pic.jpeg",
} as const;

// What the browser tab and a search result headline show. Both halves matter:
// the name is what someone searches, the role is what tells them they found
// the right person.
export const siteTitle = `${siteIdentity.name} — ${siteIdentity.role}`;

// Structured data, so a crawler reads the page as a person rather than as
// words that happen to include a name. Derived from the identity above for the
// same reason everything else is: the schema is the one copy nobody would ever
// catch going stale, because nothing renders it.
export const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteIdentity.name,
  jobTitle: siteIdentity.role,
  url: siteIdentity.url,
  image: `${siteIdentity.url}${siteIdentity.portrait}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: siteIdentity.city,
    addressCountry: siteIdentity.countryCode,
  },
  description: siteIdentity.description,
  // No `email`. Structured data is served in every page's HTML, and the
  // contact address is deliberately kept out of served HTML (ADR-0011) — a
  // crawler that wants to reach Mike follows `url` to the Contact section.
  //
  // `sameAs` is how a crawler links the site to an identity it already knows,
  // and a wrong entry links it to someone else — so it is the short, verified
  // `profiles` list above rather than everything that might be his.
  sameAs: siteIdentity.profiles.map((profile) => profile.url),
} as const;

// The contact address, joined from its halves. Call it only from browser code
// after hydration (an effect or an event handler) — calling it during a render
// that runs on the server puts the whole address into the served HTML, which
// is the one thing the split exists to prevent.
export function contactAddress(): string {
  return [siteIdentity.email.user, siteIdentity.email.domain].join("@");
}

// What the blog calls itself: the index page's title, the intro under its
// heading, its metadata description, and the RSS feed's channel. One copy, so
// the page, a search result and a feed reader cannot drift apart.
export const blogTitle = `Blog — ${siteIdentity.name}`;
export const blogDescription =
  "Notes on building things, running a business, travel and small personal experiments — whatever seemed worth writing down.";
