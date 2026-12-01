export type IconName =
  | "github"
  | "linkedin"
  | "telegram"
  | "mail"
  | "arrow-up-right"
  | "copy"
  | "check"
  | "close"
  | "sun"
  | "moon"
  | "send";

export interface SocialLink {
  label: string;
  href: string;
  icon: IconName;
  handle: string;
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
