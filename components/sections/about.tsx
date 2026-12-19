import PageSection from "@/components/page-section";
import { section } from "@/lib/page-outline";

const nowItems = [
  "Running and strength training",
  "Traveling",
];

const About = () => {
  return (
    <PageSection section={section.about}>
      <div className="space-y-4 text-muted-foreground">
        <p>
          I studied engineering and started out writing software. Now most of
          my day goes into running businesses in Thailand: operations,
          procurement and looking after clients. I still write code, mostly
          for my own projects.
        </p>
        <p>
          This site has my work history, a few things I&apos;ve built, and a
          blog I write on.
        </p>
      </div>
      <h3 className="mt-8 mb-3 text-lg font-medium">What I&apos;m into now</h3>
      <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground marker:text-foreground/30">
        {nowItems.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </PageSection>
  );
};

export default About;
