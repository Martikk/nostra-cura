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
    const restore = /^#return-(\d+)(?:-(\d+))?$/.exec(hash);
    if (restore) {
      const position = Number(restore[1]);
      // Lazy photos can change the height above the enquiry form.
      const bottom = Number(restore[2]);
      const scroll = () => window.scrollTo({
        top: bottom < position ? document.documentElement.scrollHeight - innerHeight - bottom : position,
        behavior: "instant"
      });
      const observer = new ResizeObserver(scroll);
      const stop = () => observer.disconnect();
      observer.observe(document.body);
      scroll();
      const timer = window.setTimeout(stop, 3000);
      const inputs = ["wheel", "touchstart", "keydown", "pointerdown"];
      inputs.forEach(type => window.addEventListener(type, stop));
      return () => {
        stop();
        clearTimeout(timer);
        inputs.forEach(type => window.removeEventListener(type, stop));
      };
    }
    if (hash) scrollToSection(decodeURIComponent(hash.slice(1)));
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [hash, pathname]);
}
