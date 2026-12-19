import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/components/animated-section";
import { section } from "@/lib/page-outline";
import { siteIdentity } from "@/lib/site-identity";

const Hero = () => {
  return (
    <AnimatedSection className="flex flex-col gap-8">
      <div className="flex flex-col md:flex-row items-start gap-6 md:gap-8">
        <div className="w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden flex-shrink-0">
          <Image
            src={siteIdentity.portrait}
            alt={siteIdentity.name}
            width={112}
            height={112}
            className="object-cover w-full h-full"
            priority
          />
        </div>
        <div className="space-y-3">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            {siteIdentity.name}
          </h1>
          <p className="text-xl text-muted-foreground">{siteIdentity.role}</p>
          <p className="text-sm text-muted-foreground">
            Based in {siteIdentity.location}
          </p>
        </div>
      </div>
      <p className="text-muted-foreground">
        Hi, I&apos;m Mike. I used to write software, and now I mostly run
        businesses here in Thailand. I still code my own projects, and I write
        on my blog about work, travel and whatever I&apos;m into at the time.
      </p>
      <div className="flex flex-wrap gap-3">
        <Button
          size="sm"
          className="rounded-md px-4 bg-foreground text-background hover:bg-foreground/85"
          asChild
        >
          <Link href="/blog">
            Read the blog
            <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="rounded-md px-4 transition-all border-foreground/20 text-foreground/80 hover:text-foreground hover:border-foreground/50"
          asChild
        >
          <a href={section.contact.href}>Get in touch</a>
        </Button>
      </div>
    </AnimatedSection>
  );
};

export default Hero;
