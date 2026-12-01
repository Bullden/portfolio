"use client";

import { useCallback, useSyncExternalStore } from "react";

const PARAM = "tech";
const CHANGE_EVENT = "tech-filter-change";

// Filter lives in the URL (?tech=React), so shared links keep it.
// replaceState doesn't trigger any event, so we fire our own
function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

function getSnapshot() {
  return new URLSearchParams(window.location.search).get(PARAM);
}

export function useTechFilter() {
  const activeTech = useSyncExternalStore(subscribe, getSnapshot, () => null);

  const setTech = useCallback((tech: string | null) => {
    const url = new URL(window.location.href);
    if (tech) {
      url.searchParams.set(PARAM, tech);
    } else {
      url.searchParams.delete(PARAM);
    }
    window.history.replaceState(null, "", url);
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);

  const toggleTech = useCallback(
    (tech: string) => setTech(getSnapshot() === tech ? null : tech),
    [setTech],
  );

  return { activeTech, setTech, toggleTech };
}
