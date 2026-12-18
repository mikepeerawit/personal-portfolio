import Link from "next/link";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
  SheetTitle,
} from "@/components/ui/sheet";
import { pageOutline } from "@/lib/page-outline";
import { siteIdentity } from "@/lib/site-identity";

// The Blog is a route of its own rather than a section of the page, so it is
// not in the Page Outline. It leads both navs: it is the part of the site that
// changes, and the reason most people come back.
const blogLink = { href: "/blog", label: "Blog" } as const;

type HeaderProps = {
  // Off the home page, a section's `#id` would point at the current page,
  // where the section does not exist. Other pages pass `"/"` so the outline's
  // links lead back to the home page's anchors.
  sectionBase?: "" | "/";
};

const linkClass =
  "text-foreground/60 transition-all duration-300 hover:text-foreground";

const Header = ({ sectionBase = "" }: HeaderProps) => {
  const navItems = [
    blogLink,
    ...pageOutline
      .filter((item) => item.inNav)
      .map((item) => ({
        href: `${sectionBase}${item.href}`,
        label: item.label,
      })),
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-black/50 backdrop-blur supports-[backdrop-filter]:bg-black/50">
      <div className="max-w-[650px] mx-auto flex h-[var(--header-height)] items-center justify-between gap-6 px-4 md:px-6">
        <Link
          href="/"
          className="whitespace-nowrap text-sm font-semibold tracking-tight text-foreground/90 hover:text-foreground transition-colors"
        >
          {siteIdentity.name}
        </Link>
        <nav aria-label="Main" className="hidden md:flex gap-4 text-sm">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className={linkClass}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open menu"
                className="flex items-center justify-center h-10 w-10 rounded-md text-foreground/60 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Menu aria-hidden="true" className="w-6 h-6" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-black/95">
              <SheetTitle className="sr-only">Navigation menu</SheetTitle>
              <nav aria-label="Main" className="grid gap-6 text-lg mt-10 pl-6">
                {navItems.map((item) => (
                  <SheetClose key={item.href} asChild>
                    <Link href={item.href} className={`${linkClass} pl-4`}>
                      {item.label}
                    </Link>
                  </SheetClose>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
