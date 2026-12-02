"use client";

import { useEffect, useState } from "react";

// Highlights the nav item for the section on screen.
// rootMargin shrinks the viewport to a thin line at ~40% height, whatever crosses it is active
export function useActiveSection(ids: string[]) {
  const [activeId, setActiveId] = useState(ids[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -59% 0px" },
    );

    ids.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    // last section is too short to reach the line, so just pick it at the bottom
    const onScroll = () => {
      const scrolledToBottom =
        window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
      if (scrolledToBottom) setActiveId(ids[ids.length - 1]);
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [ids]);

  return activeId;
}
