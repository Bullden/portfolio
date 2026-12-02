import type { ReactNode } from "react";
import { SectionTitle } from "@/components/atoms/SectionTitle";

interface SectionProps {
  id: string;
  title: string;
  children: ReactNode;
}

export function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
      <SectionTitle>{title}</SectionTitle>
      {children}
    </section>
  );
}
