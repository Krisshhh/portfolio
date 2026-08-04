// Scrolls a section into view, accounting for the fixed header, and always
// measures against the current (settled) layout rather than trusting the
// browser's native fragment-jump, which can land short/long once fonts or
// animated content shift the page after the jump is computed.
const NAV_OFFSET = 96; // matches scroll-mt-24 / html { scroll-padding-top }

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;

  const top = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  window.scrollTo({ top: Math.max(top, 0), behavior: reduceMotion ? "auto" : "smooth" });
  history.pushState(null, "", `#${id}`);
}
