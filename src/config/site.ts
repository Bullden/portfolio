import { FaGithub, FaLinkedin, FaTelegram } from "react-icons/fa6";
import { LuMail } from "react-icons/lu";
import type { SectionLink, SocialLink } from "@/types/content";

export const siteConfig = {
  name: "Denys Bulanov",
  role: "Full-Stack / Frontend Engineer",
  tagline:
    "I build React & Next.js products and the Node.js services behind them, and I like knowing whether what we shipped actually worked.",
  email: "deniiserbull@gmail.com",
};

export const socialLinks: SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/bullden",
    username: "@bullden",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/deniiser",
    username: "in/deniiser",
    icon: FaLinkedin,
  },
  {
    label: "Telegram",
    href: "https://t.me/bullden",
    username: "@bullden",
    icon: FaTelegram,
  },
  {
    label: "Email",
    href: `mailto:${siteConfig.email}`,
    username: siteConfig.email,
    icon: LuMail,
  },
];

// used by the sidebar nav, keep the same order as on the page
export const sections: SectionLink[] = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export const sectionIds = sections.map((section) => section.id);
