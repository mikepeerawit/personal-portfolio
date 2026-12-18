import { TimelineItem } from "../types";

// What Mike works on now. No dates or titles: none are on record, and the
// site does not invent them.
export const businesses: TimelineItem[] = [
  {
    title: "Taihue International Medical Co., Ltd.",
    subtitle: "Industrial & medical trading",
    description:
      "An industrial and medical supplies trading business in Thailand. I run day-to-day operations, procurement, and client accounts.",
  },
  {
    title: "SET Industries",
    subtitle: "Family business",
    description: "A family industrial business in Thailand.",
  },
];

// Engineering background: the software roles before the businesses.
export const experiences: TimelineItem[] = [
  {
    title: "Full Stack Developer",
    subtitle: "motorhub.",
    date: "2022 - 2023",
    description:
      "Designed and developed scalable e-commerce systems using modern JavaScript frameworks and AWS, while optimizing database schemas and collaborating cross-functionally to deliver seamless web experiences.",
    tags: ["React", "Next.js", "Tailwind", "AWS", "Astro"],
    url: "https://www.facebook.com/motorhubthailand/",
  },
  {
    title: "Performance Tester Intern",
    subtitle: "KBTG",
    date: "Jun 2022 - Jul 2022",
    description:
      "Conducted performance testing for mobile banking systems using LoadRunner, while implementing monitoring dashboards with Grafana and compiling detailed test reports to support performance analysis and decision-making.",
    tags: ["LoadRunner", "Grafana"],
    url: "https://www.kbtg.tech/en/home",
  },
  {
    title: "Full Stack Developer Intern",
    subtitle: "Full Team",
    date: "Aug 2021 - Dec 2021",
    description:
      "Built and enhanced CMS features for a POS software platform, enabling clients to manage products through a React.js interface, and implemented dynamic sorting and filtering using GORM and optimized SQL queries.",
    tags: ["React", "GORM", "SQL", "Go"],
    url: "https://www.fullteam.tech/#",
  },
];
