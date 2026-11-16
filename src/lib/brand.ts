/** Identité « dev » du site : modifier ici pour changer partout. */
export const BRAND = {
  handle: "mikeweda",
  tld: ".dev",
  full: "mikeweda.dev",
  accent: "#ffb020",
  ink: "#140d00",
} as const;

/**
 * Icône : un « m » suivi d'un curseur de terminal (m_).
 * Chemins partagés entre le site, le favicon et les images OG.
 */
export const MARK_M_PATH = "M15 45V27q0-7 6.5-7T28 27v18M28 27q0-7 6.5-7T41 27v18";
export const MARK_CURSOR = { x: 45.5, y: 39.5, width: 8, height: 5.5, rx: 1.2 } as const;
