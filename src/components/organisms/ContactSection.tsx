import { ContactRow } from "@/components/molecules/ContactRow";
import { CopyEmailButton } from "@/components/molecules/CopyEmailButton";
import { Section } from "@/components/molecules/Section";
import { ContactForm } from "@/components/organisms/ContactForm";
import { siteConfig, socialLinks } from "@/config/site";

export function ContactSection() {
  const links = socialLinks.filter((link) => link.icon !== "mail");

  return (
    <Section id="contact" title="Contact">
      <h3 className="text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
        Let&apos;s build something.
      </h3>
      <p className="mt-4 mb-8 max-w-md leading-relaxed text-muted">
        Open to full-time roles and interesting contracts. Drop a message here and it lands
        straight in my Telegram and inbox. I usually reply within a day.
      </p>

      <ContactForm />

      <p className="mt-14 mb-4 text-xs font-semibold uppercase tracking-widest text-subtle">
        Or reach me directly
      </p>
      <CopyEmailButton email={siteConfig.email} />

      <div className="mt-6">
        {links.map((link) => (
          <ContactRow key={link.label} link={link} />
        ))}
      </div>
    </Section>
  );
}
