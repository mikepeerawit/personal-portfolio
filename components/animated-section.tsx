"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

// A section that fades up as it scrolls into view — as an enhancement only.
//
// The server renders it fully visible, and so does the browser until the
// effect below has run: content never ships at `opacity: 0`, so it reads the
// same without JavaScript, to a crawler, and to a share-card scraper. After
// hydration a section that is still below the fold is hidden and fades in when
// it is scrolled to; one already on screen is left alone, so nothing visible
// ever flickers out and back. A visitor who asks for reduced motion, or a
// browser without IntersectionObserver, gets no animation at all.
type Phase = "static" | "waiting" | "shown";

const AnimatedSection = ({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) => {
  const ref = useRef<HTMLElement>(null);
  const [phase, setPhase] = useState<Phase>("static");

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    setPhase("waiting");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setPhase("shown");
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -100px 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id={id}
      className={cn(
        className,
        phase === "waiting" && "opacity-0 translate-y-5",
        phase === "shown" &&
          "opacity-100 translate-y-0 transition-[opacity,transform] duration-500 ease-out",
      )}
    >
      {children}
    </section>
  );
};

export default AnimatedSection;
