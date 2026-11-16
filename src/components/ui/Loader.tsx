import { initialProfile } from "@/data/portfolioData";
import { BRAND } from "@/lib/brand";
import { BrandMark } from "@/components/ui/Brand";

/**
 * Écran de chargement (1re visite de la session uniquement).
 * 100 % CSS : rendu par le serveur, aucune attente du JavaScript.
 * Le script d'init du layout pose data-loader="on" | "off" sur <html>.
 */
export function Loader() {
  const letters = BRAND.full.split("");
  const dot = BRAND.handle.length;

  return (
    <div className="loader" aria-hidden="true">
      <div className="flex flex-col items-center">
        <span className="loader-mark">
          <BrandMark size={64} blink />
        </span>
        <span className="mt-6 flex overflow-hidden font-mono text-2xl font-semibold tracking-[-0.02em] text-ink">
          {letters.map((ch, i) => (
            <span
              key={i}
              className={`loader-letter ${i >= dot ? "text-accent" : ""}`}
              style={{ animationDelay: `${0.1 + i * 0.025}s` }}
            >
              {ch}
            </span>
          ))}
        </span>
        <span className="loader-caption mt-2 font-mono text-xs uppercase tracking-[0.2em] text-muted">
          {initialProfile.name} · {initialProfile.title}
        </span>
      </div>
      <span className="loader-bar" />
    </div>
  );
}
