import PageSection from "@/components/page-section";
import { section } from "@/lib/page-outline";

const nowItems = [
  "Running and strength training",
  "Traveling light",
  "Running small personal experiments — and writing up what happens",
];

const About = () => {
  return (
    <PageSection section={section.about}>
      <div className="space-y-4 text-muted-foreground">
        <p>
          I trained as an engineer and started out writing software. These
          days most of my time goes into running businesses in Thailand —
          operations, procurement, and looking after clients — and I still
          build things whenever there&apos;s a problem worth automating.
        </p>
        <p>
          This site is where I keep track of all of it: what I&apos;m working
          on, what I&apos;m building, and the things I learn along the way.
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
