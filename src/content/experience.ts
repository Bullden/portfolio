import type { Experience } from "@/types/content";

export const experience: Experience[] = [
  {
    company: "Rezet",
    role: "Full-Stack Engineer",
    period: "Sep 2025 — Present",
    product: "B2C AI-powered content generation platform",
    highlights: [
      "Build Node.js services and APIs alongside the React / Next.js frontend",
      "Work with the design team to take new product surfaces from concept to live, cutting delivery from days to hours",
      "Shipped the whole portfolio of marketing landing pages and acquisition funnels, from build to deployment",
      "Own frontend experimentation, so growth can test and iterate without waiting on engineering",
      "Instrumented product analytics and improved page load performance and GEO across the landing pages",
    ],
    stack: ["Next.js", "TypeScript", "Node.js", "GrowthBook", "Mixpanel", "Google Tag Manager"],
  },
  {
    company: "Vienna Insurance Group",
    role: "Frontend Engineer",
    period: "Feb 2023 — Sep 2025",
    product: "Insurance platform for CASCO, travel and other products",
    highlights: [
      "Led the migration to a server-rendered architecture, improving load performance and search visibility",
      "Designed a micro-frontend architecture so modules could be built and released independently",
      "Launched the platform as native iOS and Android apps from the existing codebase",
      "Built the customer account area: policy management, purchase flows and documents",
    ],
    stack: ["React", "Next.js", "TypeScript", "Micro-frontends", "Capacitor"],
  },
  {
    company: "QIT Software",
    role: "Frontend Developer",
    period: "Feb 2021 — Feb 2023",
    product: "Travel, subscription and rental platforms",
    highlights: [
      "Took several client products from an empty repository to production",
      "Built promo code and recurring subscription systems that became core revenue flows",
      "Reduced drop-off across forms and checkout by redesigning the interactions",
    ],
    stack: ["React", "Vue.js", "Redux", "TypeScript", "Node.js"],
  },
  {
    company: "DZENCode, Fivewalls, Anuitex",
    role: "React Native & Full-Stack",
    period: "2019 — 2021",
    product: "Crypto trading, food ordering and e-commerce apps",
    highlights: [
      "Performance work and App Store / Google Play releases for a crypto trading app",
      "Mobile food ordering application and an online bookstore platform",
    ],
    stack: ["React Native", "Redux-Saga", "Node.js", "MongoDB"],
  },
];
