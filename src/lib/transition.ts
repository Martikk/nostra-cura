import { flushSync } from "react-dom";

/**
 * Run a route change inside a View Transition where the browser supports it.
 * Falls back to an immediate update, and never animates for reduced-motion visitors.
 */
export function withViewTransition(update: () => void) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || typeof document.startViewTransition !== "function") { update(); return; }
  document.startViewTransition(() => flushSync(update));
}
