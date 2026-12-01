interface SectionHeadingProps {
  children: string;
}

// Sticky title on mobile. On desktop the sidebar nav does this job,
// so we hide it there (screen readers still see it)
export function SectionHeading({ children }: SectionHeadingProps) {
  return (
    <div className="sticky top-0 z-20 -mx-6 mb-6 bg-background/80 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only">
      <h2 className="text-sm font-semibold uppercase tracking-widest text-fg">
        {children}
      </h2>
    </div>
  );
}
