import type { ReactNode } from "react";

interface SplitLayoutProps {
  aside: ReactNode;
  children: ReactNode;
}

export function SplitLayout({ aside, children }: SplitLayoutProps) {
  return (
    <div className="relative z-10 mx-auto min-h-screen max-w-6xl px-6 py-12 md:px-12 md:py-20 lg:px-24 lg:py-0">
      <div className="lg:flex lg:justify-between lg:gap-4">
        {aside}
        <main id="content" className="pt-16 lg:w-[52%] lg:py-24">
          {children}
        </main>
      </div>
    </div>
  );
}
