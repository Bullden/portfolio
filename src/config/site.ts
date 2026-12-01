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
    handle: "@bullden",
    icon: "github",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/deniiser",
    handle: "in/deniiser",
    icon: "linkedin",
  },
  {
    label: "Telegram",
    href: "https://t.me/bullden",
    handle: "@bullden",
    icon: "telegram",
  },
  {
    label: "Email",
    href: `mailto:${siteConfig.email}`,
    handle: siteConfig.email,
    icon: "mail",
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
