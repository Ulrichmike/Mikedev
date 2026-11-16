import { BRAND, MARK_CURSOR, MARK_M_PATH } from "@/lib/brand";

/** Icône de marque « m_ » (le curseur clignote si `blink`). */
export function BrandMark({
  size = 36,
  blink = false,
  className = "",
}: {
  size?: number;
  blink?: boolean;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <rect width="64" height="64" rx="16" className="fill-accent" />
      <path
        d={MARK_M_PATH}
        fill="none"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-accent-fg"
      />
      <rect {...MARK_CURSOR} className={`fill-accent-fg ${blink ? "brand-cursor" : ""}`} />
    </svg>
  );
}

/** Nom de marque : mikeweda.dev */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-mono font-semibold tracking-[-0.02em] ${className}`}>
      {BRAND.handle}
      <span className="text-accent">{BRAND.tld}</span>
    </span>
  );
}
