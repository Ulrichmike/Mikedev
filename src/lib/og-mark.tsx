import { BRAND, MARK_CURSOR, MARK_M_PATH } from "@/lib/brand";

/** Icône « m_ » pour les images générées (favicon, OG) : couleurs en dur. */
export function OgMark({ size, radius = 16 }: { size: number; radius?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64">
      <rect width="64" height="64" rx={radius} fill={BRAND.accent} />
      <path d={MARK_M_PATH} fill="none" stroke={BRAND.ink} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <rect {...MARK_CURSOR} fill={BRAND.ink} />
    </svg>
  );
}
