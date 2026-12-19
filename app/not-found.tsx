import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <Header sectionBase="/" />
      <main className="flex min-h-[70vh] flex-col">
        <div className="max-w-[650px] w-full mx-auto px-4 md:px-6 pt-16 pb-20">
          <p className="text-sm text-muted-foreground">404</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">
            This page doesn&apos;t exist
          </h1>
          <p className="mt-4 text-muted-foreground">
            The link may be old, or the page may have moved.
          </p>
          <div className="mt-8 flex gap-6 text-sm">
            <Link href="/" className="text-foreground/70 hover:text-foreground transition-colors">
              ← Home
            </Link>
            <Link href="/blog" className="text-foreground/70 hover:text-foreground transition-colors">
              Blog
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
