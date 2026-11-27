import type { CSSProperties, ReactNode } from "react";
import type { Variants } from "motion/react";

export const EASE = [0.16, 1, 0.3, 1] as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Délai d'apparition en secondes (pour les cascades) */
  delay?: number;
  as?: "div" | "li" | "section" | "article" | "p" | "ul" | "ol";
}

/**
 * Apparition à l'entrée dans l'écran, 100 % CSS (cf. [data-reveal] dans
 * globals.css). Un seul observateur pour tout le site (<RevealObserver />) :
 * utilisable dans les composants serveur, sans JavaScript par élément.
 */
export function Reveal({ children, className, delay = 0, as = "div" }: RevealProps) {
  const Comp = as;
  return (
    <Comp
      data-reveal=""
      className={className}
      style={delay ? ({ "--rd": `${delay}s` } as CSSProperties) : undefined}
    >
      {children}
    </Comp>
  );
}

/* Variantes Motion, pour les composants interactifs qui animent encore en JS */
export const staggerContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
};
