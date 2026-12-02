import type { IconType } from "react-icons";

export interface SocialLink {
  label: string;
  href: string;
  icon: IconType;
  username: string;
}

export interface SectionLink {
  id: string;
  label: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  product: string;
  highlights: string[];
  stack: string[];
}

export interface SkillGroup {
  title: string;
  items: string[];
}
