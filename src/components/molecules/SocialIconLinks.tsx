import { ExternalLink } from "@/components/atoms/ExternalLink";
import type { SocialLink } from "@/types/content";

export function SocialIconLinks({ links }: { links: SocialLink[] }) {
  return (
    <div className="flex items-center gap-5">
      {links.map(({ label, href, icon: Icon }) => (
        <ExternalLink
          key={label}
          href={href}
          title={label}
          className="block text-subtle transition-colors hover:text-fg"
        >
          <Icon className="size-5" />
        </ExternalLink>
      ))}
    </div>
  );
}
