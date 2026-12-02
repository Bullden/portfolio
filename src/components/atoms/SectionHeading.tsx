interface SectionHeadingProps {
  children: string;
}

// Sticky title on mobile. On desktop the sidebar nav does this job
export function SectionHeading({ children }: SectionHeadingProps) {
  return (
    <div className="sticky top-0 z-20 -mx-6 mb-6 bg-background/80 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:hidden">
      <h2 className="text-sm font-semibold tracking-widest text-fg uppercase">{children}</h2>
    </div>
  );
}
