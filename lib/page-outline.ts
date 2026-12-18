// The Page Outline: the single list of sections the page is made of, in the
// order they appear. A section's anchor id, its nav href, its nav label and the
// heading a visitor reads are one record here rather than four strings that
// have to agree by hand — the href is derived from the id, so a rename cannot
// silently break in-page navigation, and the heading travels with the label, so
// a rename cannot leave the visible title behind.

export type SectionId =
  | "writing"
  | "about"
  | "experience"
  | "projects"
  | "education"
  | "contact";

export type OutlineSection = {
  id: SectionId;
  label: string;
  heading: string;
  href: `#${SectionId}`;
  // Whether the header's nav links to it. Recent Writing is the one section
  // that is left out: the nav's Blog link already leads to every post, and a
  // second link to a preview of three of them would be noise.
  inNav: boolean;
};

// The only place the order, the labels and the headings are written down. A
// heading is optional here and defaults to the label, because for most
// sections they are the same word — spelling both out would bury the sections
// that genuinely diverge under redundant repetitions. `inNav` defaults to true
// for the same reason.
const ORDER: readonly {
  id: SectionId;
  label: string;
  heading?: string;
  inNav?: boolean;
}[] = [
  { id: "writing", label: "Writing", heading: "Recent Writing", inNav: false },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience", heading: "Work Experience" },
  { id: "projects", label: "Projects", heading: "What I'm Building" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const pageOutline: readonly OutlineSection[] = ORDER.map(
  ({ id, label, heading, inNav }) => ({
    id,
    label,
    heading: heading ?? label,
    href: `#${id}`,
    inNav: inNav ?? true,
  }),
);

// Lookup by id, for the section components: each renders `section.<id>.id`
// rather than a bare string, so dropping a section from the outline is a
// compile error instead of a dead anchor.
export const section = Object.fromEntries(
  pageOutline.map((entry) => [entry.id, entry]),
) as Record<SectionId, OutlineSection>;
