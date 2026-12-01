import { ScrambleName } from "@/components/molecules/ScrambleName";
import { SectionNav } from "@/components/molecules/SectionNav";
import { SocialIconLinks } from "@/components/molecules/SocialIconLinks";
import { ThemeToggle } from "@/components/molecules/ThemeToggle";
import { siteConfig, socialLinks } from "@/config/site";

export function Sidebar() {
  return (
    <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[44%] lg:flex-col lg:justify-between lg:py-24">
      <div>
        <ScrambleName text={siteConfig.name} />
        <h2 className="mt-3 text-lg font-medium tracking-tight text-fg sm:text-xl">
          {siteConfig.role}
        </h2>
        <p className="mt-4 max-w-xs leading-normal text-muted">{siteConfig.tagline}</p>

        <SectionNav />
      </div>

      <div className="mt-8 flex items-center gap-6 lg:mt-0">
        <SocialIconLinks links={socialLinks} />
        <span className="h-5 w-px bg-line" />
        <ThemeToggle />
      </div>
    </header>
  );
}
