import Link from "next/link";
import { feedPath } from "@/lib/rss";
import { siteIdentity } from "@/lib/site-identity";

const links = [
  { href: "/", label: "Home" },
  { href: "/blog", label: "Blog" },
  { href: feedPath, label: "RSS" },
] as const;

const linkClass = "hover:text-foreground transition-colors";

// Rendered at build, so the year is the build's — a site Vercel rebuilds on
// every merge is never far behind.
const Footer = () => {
  return (
    <footer className="w-full border-t border-foreground/10">
      <div className="max-w-[650px] mx-auto px-4 md:px-6 py-8 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between text-sm text-foreground/50">
        <p>
          © {new Date().getFullYear()} {siteIdentity.name}
        </p>
        <nav aria-label="Footer" className="flex flex-wrap gap-5">
          {links.map((link) =>
            link.href === feedPath ? (
              <a key={link.href} href={link.href} className={linkClass}>
                {link.label}
              </a>
            ) : (
              <Link key={link.href} href={link.href} className={linkClass}>
                {link.label}
              </Link>
            ),
          )}
          <a href={siteIdentity.cv} className={linkClass} download>
            CV (PDF)
          </a>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
