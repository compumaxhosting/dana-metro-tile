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

function getButtonLabel(element: HTMLElement) {
  return (
    element.getAttribute("aria-label") ||
    element.innerText ||
    element.textContent ||
    element.getAttribute("title") ||
    ""
  )
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 100);
}

function toButtonName(label: string) {
  return label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 60);
}

export default function GoogleAnalyticsButtonTracker() {
  useEffect(() => {
    const trackButtonClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;

      const control = event.target.closest("button, a, [role='button']");
      if (!(control instanceof HTMLElement)) return;

      const isButton = control instanceof HTMLButtonElement;
      const isLink = control instanceof HTMLAnchorElement;
      const elementType = isButton
        ? "button"
        : isLink
          ? "link"
          : "role_button";
      const label = getButtonLabel(control);
      const href = isLink ? control.getAttribute("href") || "" : "";
      const isPhoneLink = href.startsWith("tel:");
      const isEmailLink = href.startsWith("mailto:");
      const destination = href
        ? new URL(href, window.location.origin)
        : null;
      const hostname = destination?.hostname.replace(/^www\./, "") || "";
      const socialNetwork = ["instagram", "facebook", "tiktok"].find(
        (network) =>
          hostname === `${network}.com` ||
          hostname.endsWith(`.${network}.com`)
      );
      const isWhatsApp =
        hostname === "wa.me" || hostname.endsWith(".whatsapp.com");
      const isStyledLink =
        isLink &&
        (control.classList.contains("btn") ||
          [...control.classList].some((className) =>
            /^(bg-|px-|py-)/.test(className)
          ));

      let buttonCategory = "interaction";
      let buttonName = toButtonName(label);

      if (isPhoneLink) {
        buttonCategory = "contact";
        buttonName = "call_button";
      } else if (isEmailLink) {
        buttonCategory = "contact";
        buttonName = "email_button";
      } else if (isWhatsApp) {
        buttonCategory = "messaging";
        buttonName = "whatsapp_button";
      } else if (socialNetwork) {
        buttonCategory = "social_media";
        buttonName = `${socialNetwork}_social_media_button`;
      } else if (isButton && control.type === "submit") {
        buttonCategory = "form_submit";
        buttonName = buttonName ? `${buttonName}_button` : "submit_button";
      } else if (isLink) {
        buttonCategory = isStyledLink
          ? "action"
          : destination?.origin === window.location.origin
            ? "navigation"
            : "external_link";
        buttonName = buttonName ? `${buttonName}_button` : "unlabeled_link";
      } else {
        buttonName = buttonName ? `${buttonName}_button` : "unlabeled_button";
      }

      let buttonDestination = "";
      if (isPhoneLink) {
        buttonDestination = "phone";
      } else if (isEmailLink) {
        buttonDestination = "email";
      } else if (destination) {
        buttonDestination =
          destination.origin === window.location.origin
            ? destination.pathname
            : hostname;
      }

      window.gtag?.("event", "button_click", {
        button_name: buttonName,
        button_category: buttonCategory,
        button_label: label || "unlabeled",
        button_type: isButton ? control.type : elementType,
        button_id: control.id || "(none)",
        button_destination: buttonDestination || "(none)",
        page_path: window.location.pathname,
      });
    };

    document.addEventListener("click", trackButtonClick, true);
    return () => document.removeEventListener("click", trackButtonClick, true);
  }, []);

  return null;
}
