import { Download } from "lucide-react";
import Header from "@/components/sections/header";
import Hero from "@/components/sections/hero";
import RecentWriting from "@/components/sections/recent-writing";
import About from "@/components/sections/about";
import Projects from "@/components/sections/projects";
import Contact from "@/components/sections/contact";
import Footer from "@/components/sections/footer";
import TimelineSection from "@/components/timeline-section";
import { businesses, experiences } from "@/data/constants/experience-data";
import { education } from "@/data/constants/education-data";
import { section } from "@/lib/page-outline";
import { siteIdentity } from "@/lib/site-identity";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex min-h-screen flex-col">
        <div className="w-full">
          <div className="max-w-[650px] mx-auto px-4 md:px-6 pt-6 pb-12 md:pt-10 md:pb-20 space-y-10 md:space-y-10">
            <Hero />
            <RecentWriting />
            <About />
            <TimelineSection
              section={section.experience}
              groups={[
                { items: businesses },
                { label: "Engineering background", items: experiences },
              ]}
            >
              <a
                href={siteIdentity.cv}
                download
                className="inline-flex items-center gap-1.5 mt-10 text-sm text-foreground/60 hover:text-foreground transition-colors"
              >
                <Download aria-hidden="true" className="h-3.5 w-3.5" />
                Download CV (PDF)
              </a>
            </TimelineSection>
            <Projects />
            <TimelineSection section={section.education} groups={[{ items: education }]} />
            <Contact />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
