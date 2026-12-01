import { Icon } from "@/components/atoms/Icon";
import type { SocialLink } from "@/types/content";

export function SocialIconLinks({ links }: { links: SocialLink[] }) {
  return (
    <ul className="flex items-center gap-5" aria-label="Social media">
      {links.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            target={link.href.startsWith("mailto:") ? undefined : "_blank"}
            rel="noreferrer noopener"
            aria-label={link.label}
            title={link.label}
            className="block text-subtle transition-colors hover:text-fg"
          >
            <Icon name={link.icon} className="size-5" />
          </a>
        </li>
      ))}
    </ul>
  );
}
