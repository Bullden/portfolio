import type { ReactNode } from "react";
import { SectionHeading } from "@/components/atoms/SectionHeading";

interface SectionProps {
  id: string;
  title: string;
  children: ReactNode;
}

export function Section({ id, title, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-label={title}
      className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
    >
      <SectionHeading>{title}</SectionHeading>
      {children}
    </section>
  );
}
