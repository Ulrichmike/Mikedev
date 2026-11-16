import type Lenis from "lenis";

/** Instance Lenis active (posée par <SmoothScroll />), null si désactivé. */
let lenis: Lenis | null = null;

export const HEADER_OFFSET = -88;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

/** Défile en douceur jusqu'à une section ; renvoie false si elle n'existe pas. */
export function scrollToId(id: string): boolean {
  const el = document.getElementById(id);
  if (!el) return false;
  if (lenis) lenis.scrollTo(el, { offset: HEADER_OFFSET, duration: 1.3 });
  else el.scrollIntoView({ behavior: "smooth" });
  return true;
}
