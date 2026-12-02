import { useSyncExternalStore } from "react";

const PARAM = "tech";
const CHANGE_EVENT = "tech-filter-change";

// Filter lives in the URL (?tech=Next.js), so shared links keep it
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

function setTech(tech: string | null) {
  const url = new URL(window.location.href);
  if (tech) {
    url.searchParams.set(PARAM, tech);
  } else {
    url.searchParams.delete(PARAM);
  }
  window.history.replaceState(null, "", url);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function useTechFilter() {
  const activeTech = useSyncExternalStore(subscribe, getSnapshot, () => null);

  function toggleTech(tech: string) {
    setTech(activeTech === tech ? null : tech);
  }

  return { activeTech, setTech, toggleTech };
}
