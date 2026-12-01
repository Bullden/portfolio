import type { SkillGroup } from "@/types/content";

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Vue.js",
      "Redux",
      "Redux-Saga",
      "Tailwind CSS",
      "styled-components",
      "Material UI",
    ],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express", "Nest.js", "MongoDB"],
  },
  {
    title: "Mobile",
    items: ["React Native", "Capacitor"],
  },
  {
    title: "Growth & Analytics",
    items: ["GrowthBook", "A/B testing", "Feature flags", "Mixpanel", "Google Tag Manager"],
  },
  {
    title: "AI tooling",
    items: ["Claude Code", "MCP servers", "LLM API integration"],
  },
  {
    title: "Testing & Infra",
    items: ["Jest", "Cypress", "Git", "Vercel"],
  },
];

export const education = {
  degree: "MSc, Computer Engineering and Programming",
  school: "National Technical University “Kharkiv Polytechnic Institute”",
  period: "2016 — 2021",
};

export const languages = ["Ukrainian — native", "English — B2"];
