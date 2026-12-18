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

// The Blog is a route of its own rather than a section of the page, so it is
// not in the Page Outline: it has no anchor and no heading there. It sits after
// the outline's sections in both navs.
const blogLink = { href: "/blog", label: "Blog" } as const;

type HeaderProps = {
  // Off the home page, a section's `#id` would point at the current page,
  // where the section does not exist. Blog pages pass `"/"` so the outline's
  // links lead back to the home page's anchors.
  sectionBase?: "" | "/";
};

const Header = ({ sectionBase = "" }: HeaderProps) => {
  const navItems = [
    ...pageOutline.map((item) => ({
      href: `${sectionBase}${item.href}`,
      label: item.label,
    })),
    blogLink,
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-black/50 backdrop-blur supports-[backdrop-filter]:bg-black/50">
      <div className="w-full max-w-full flex h-[var(--header-height)] items-center justify-end md:justify-center px-4">
        <nav className="hidden md:flex gap-6 text-sm">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-foreground/60 transition-all duration-300 hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <div className="flex items-center justify-center h-10 w-10">
                <Menu className="w-10 h-10 text-foreground/60 hover:text-foreground" />
                <span className="sr-only">Toggle Menu</span>
              </div>
            </SheetTrigger>
            <SheetContent side="right" className="bg-black/95">
              <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              <nav className="grid gap-6 text-lg mt-10 pl-6">
                {navItems.map((item) => (
                  <SheetClose key={item.href} asChild>
                    <Link
                      href={item.href}
                      className="text-foreground/60 hover:text-foreground transition-all duration-300 pl-4"
                    >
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
