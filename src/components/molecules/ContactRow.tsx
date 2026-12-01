import { Icon } from "@/components/atoms/Icon";
import type { SocialLink } from "@/types/content";

export function ContactRow({ link }: { link: SocialLink }) {
  const isExternal = !link.href.startsWith("mailto:");

  return (
    <a
      href={link.href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noreferrer noopener" : undefined}
      className="group flex items-center justify-between gap-4 border-b border-line py-4 transition-colors hover:border-faint"
    >
      <span className="flex items-center gap-3 text-fg/85 transition-colors group-hover:text-fg">
        <Icon name={link.icon} className="size-5 text-subtle transition-colors group-hover:text-accent" />
        {link.label}
      </span>
      <span className="flex items-center gap-2 font-mono text-xs text-subtle">
        <span className="hidden sm:inline">{link.handle}</span>
        <Icon
          name="arrow-up-right"
          className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </span>
    </a>
  );
}
