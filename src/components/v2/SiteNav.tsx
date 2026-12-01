"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";

const links = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contacts", href: "/contact" },
];

function isCurrent(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

// The theme and motion choice live on <html> (set before paint by the layout's
// inline script), so the buttons read them from there and stay in sync.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "data-motion"] });
  return () => observer.disconnect();
}
const getTheme = () => document.documentElement.dataset.theme ?? "dark";
const getMotion = () => document.documentElement.dataset.motion ?? "running";

/** Design: floating pill navbar with page links, a theme switch and a pause button for the project reel. */
export function SiteNav() {
  const pathname = usePathname();
  const light = useSyncExternalStore(subscribe, getTheme, () => "dark") === "light";
  const paused = useSyncExternalStore(subscribe, getMotion, () => "running") === "paused";

  function toggleTheme() {
    const next = light ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  }

  function toggleMotion() {
    const next = paused ? "running" : "paused";
    document.documentElement.dataset.motion = next;
    try {
      localStorage.setItem("motion", next);
    } catch {}
  }

  const iconBtn =
    "flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-pill text-text-primary transition-colors hover:text-accent-text";

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 top-3 z-50 mx-auto flex w-fit max-w-[calc(100vw-24px)] flex-wrap items-center justify-center gap-1 rounded-full border border-line bg-surface/85 p-1.5 backdrop-blur sm:gap-1.5 md:right-auto md:top-4 md:mx-0 md:left-[max(48px,calc((100vw-1120px)/2))] lg:left-[max(64px,calc((100vw-1120px)/2))]"
    >
      {links.map((l) => {
        const current = isCurrent(pathname, l.href);
        return (
          <Link
            key={l.href}
            href={l.href}
            aria-current={current ? "page" : undefined}
            className={`rounded-full px-3 py-2.5 text-[14px] font-medium leading-5 transition-colors sm:px-4 sm:text-[15px] ${
              current ? "bg-accent text-white" : "bg-pill text-accent-text hover:text-text-primary"
            }`}
          >
            {l.label}
          </Link>
        );
      })}
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={light ? "Switch to dark mode" : "Switch to light mode"}
        className={iconBtn}
      >
        {light ? (
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
          </svg>
        ) : (
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </svg>
        )}
      </button>
      <button
        type="button"
        onClick={toggleMotion}
        aria-pressed={paused}
        aria-label={paused ? "Play animations" : "Pause animations"}
        className={`${iconBtn} max-[420px]:hidden`}
      >
        {paused ? (
          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M7 5v14l12-7z" />
          </svg>
        ) : (
          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <rect x="6" y="5" width="4" height="14" rx="1" />
            <rect x="14" y="5" width="4" height="14" rx="1" />
          </svg>
        )}
      </button>
    </nav>
  );
}
