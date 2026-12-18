import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const header = el.parentElement?.classList.contains("division-home")
    ? document.querySelector("header.nav")?.getBoundingClientRect().height ?? 0 : 0;
  const top = id === "home" ? 0 : el.getBoundingClientRect().top + window.scrollY - header;
  window.scrollTo({ top: Math.max(0, top), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  // Keyboard and screen-reader users continue from the section they asked for.
  if (id !== "home") {
    if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
  }
}

export function useHashScroll() {
  const { hash, pathname } = useLocation();
  useEffect(() => {
    if (hash) scrollToSection(decodeURIComponent(hash.slice(1)));
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [hash, pathname]);
}
