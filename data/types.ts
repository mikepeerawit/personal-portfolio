// Common types used across the application

export type TimelineItem = {
  title: string;
  subtitle?: string;
  // Optional: an entry whose dates are not known shows none rather than a
  // made-up range.
  date?: string;
  description: string;
  url?: string;
  tags?: string[];
};

export type Project = {
  title: string;
  description: string;
  tags: string[];
  // Where to read more. A link to a Post (`/blog/<slug>`) is shown only when
  // that Post is visible in the build, so a Draft never becomes a dead link.
  links?: { label: string; href: string }[];
  year?: string;
};
