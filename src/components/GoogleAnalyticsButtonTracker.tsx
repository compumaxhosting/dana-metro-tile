"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    gtag?: (
      command: "event",
      eventName: string,
      parameters: Record<string, string>
    ) => void;
  }
}

export default function GoogleAnalyticsButtonTracker() {
  useEffect(() => {
    const trackButtonClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;

      const button = event.target.closest("button");
      if (!(button instanceof HTMLButtonElement)) return;

      const buttonText = (
        button.getAttribute("aria-label") ||
        button.textContent ||
        button.getAttribute("title") ||
        ""
      )
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 100);

      window.gtag?.("event", "button_click", {
        button_text: buttonText || "unlabeled",
        button_type: button.type,
        button_id: button.id || "(none)",
        page_path: window.location.pathname,
      });
    };

    document.addEventListener("click", trackButtonClick, true);
    return () => document.removeEventListener("click", trackButtonClick, true);
  }, []);

  return null;
}
