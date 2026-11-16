// src/components/BackToTopButton.tsx
"use client";

import { scrollToId } from "@/lib/smooth-scroll";

export function BackToTopButton() {
  return (
    <button
      type="button"
      onClick={() => scrollToId("top") || window.scrollTo({ top: 0, behavior: "smooth" })}
      className="group text-sm"
    >
      <span className="link-draw">Retour en haut</span> ↑
    </button>
  );
}
