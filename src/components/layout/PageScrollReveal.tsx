"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { useReducedMotion } from "framer-motion";

type PageScrollRevealProps = {
  children: ReactNode;
};

function getRevealTargets(container: HTMLElement): HTMLElement[] {
  const sections = Array.from(
    container.querySelectorAll<HTMLElement>("section"),
  ).filter(
    (section) =>
      !section.parentElement?.closest("section") &&
      !section.closest("header, footer"),
  );

  if (sections.length > 0) return sections;

  const article = container.querySelector<HTMLElement>("main > article");
  if (article) return [article];

  const mainContent = container.querySelector<HTMLElement>("main > div");
  return mainContent ? [mainContent] : [];
}

export default function PageScrollReveal({
  children,
}: PageScrollRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;

    if (
      !container ||
      prefersReducedMotion ||
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }

    const targets = getRevealTargets(container);
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          entry.target.classList.add("route-scroll-visible");
          currentObserver.unobserve(entry.target);
        });
      },
      { threshold: 0 },
    );

    targets.forEach((target) => {
      target.classList.add("route-scroll-reveal");
      observer.observe(target);
    });

    return () => observer.disconnect();
  }, [pathname, prefersReducedMotion]);

  return (
    <div
      key={pathname}
      ref={containerRef}
      className="route-page-open flex min-h-screen flex-col"
    >
      {children}
    </div>
  );
}
