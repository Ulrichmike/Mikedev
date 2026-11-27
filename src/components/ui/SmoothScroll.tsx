"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

import { scrollToId, setLenis } from "@/lib/smooth-scroll";

/**
 * Défilement fluide (Lenis) sur tout le site.
 * Les liens d'ancre de la page courante (#id ou /#id) défilent en douceur ;
 * les fenêtres (palette, terminal, CV, lightbox) gardent leur scroll natif
 * grâce à l'attribut data-lenis-prevent.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine) and (hover: hover)").matches) return;

    const instance = new Lenis({
      lerp: 0.2,
      wheelMultiplier: 1,
      syncTouch: false,
      autoRaf: true,
    });
    setLenis(instance);

    // Intercepte les liens d'ancre vers la page courante, avant Next/Link
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>("a[href*='#']");
      if (!a) return;
      const url = new URL(a.href, window.location.href);
      if (url.pathname !== window.location.pathname || !url.hash) return;
      if (scrollToId(decodeURIComponent(url.hash.slice(1)))) {
        e.preventDefault();
        history.replaceState(null, "", url.hash);
      }
    };
    document.addEventListener("click", onClick, true);

    // Arrivée sur /#section depuis une autre page
    if (window.location.hash) {
      const id = decodeURIComponent(window.location.hash.slice(1));
      requestAnimationFrame(() => scrollToId(id));
    }

    return () => {
      document.removeEventListener("click", onClick, true);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  return null;
}
