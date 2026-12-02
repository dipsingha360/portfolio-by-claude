"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Scroll reveal: blocks below the first screen fade in and rise 16px the
// first time they scroll into view. Blocks already on screen are never
// touched, so nothing flashes on load. Off when the visitor prefers reduced
// motion.
export function Reveal() {
  const pathname = usePathname();

  useEffect(() => {
    const main = document.getElementById("main");
    if (!main || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Pick blocks of a readable size: a tall wrapper is split into its
    // children so a long case study reveals piece by piece.
    const limit = window.innerHeight * 0.9;
    const targets: HTMLElement[] = [];
    const collect = (el: HTMLElement) => {
      const kids = [...el.children].filter((c): c is HTMLElement => c instanceof HTMLElement);
      if (el.getBoundingClientRect().height > limit && kids.length > 1) kids.forEach(collect);
      else if (kids.length === 1 && el.getBoundingClientRect().height > limit) collect(kids[0]);
      else targets.push(el);
    };
    [...main.children].forEach((c) => c instanceof HTMLElement && collect(c));

    // Web Animations hold the hidden state, so no attribute or class is
    // written to the page and React's markup stays untouched.
    const hidden: Keyframe = { opacity: 0, transform: "translateY(16px)" };
    const held = new Map<Element, Animation>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          held.get(entry.target)?.cancel();
          held.delete(entry.target);
          entry.target.animate([hidden, { opacity: 1, transform: "none" }], {
            duration: 500,
            easing: "ease-out",
          });
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    for (const t of targets) {
      if (t.getBoundingClientRect().top < window.innerHeight) continue;
      held.set(t, t.animate([hidden, hidden], { duration: 1, fill: "forwards" }));
      observer.observe(t);
    }
    return () => {
      observer.disconnect();
      held.forEach((a) => a.cancel());
    };
  }, [pathname]);

  return null;
}
