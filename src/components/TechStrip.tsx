import { skillGroups } from "@/data/portfolioData";
import { projectsData } from "@/data/projects";
import { brandName, LogoMark, uniqueByLogo } from "@/components/ui/TechLogo";

/** Tous les outils (stack + projets) qui ont un vrai logo de marque, sans doublon. */
function brandTools() {
  return uniqueByLogo(
    [...skillGroups.flatMap((g) => g.skills.map((s) => s.name)), ...projectsData.flatMap((p) => p.stack ?? [])],
    true,
  );
}

/**
 * Deux rubans inclinés qui se croisent (inspiré de jk.nameksociety.com) :
 * l'un ambre avec les logos officiels, l'autre sombre en sens inverse.
 */
export function TechStrip() {
  const tools = brandTools();

  return (
    <section aria-label="Technologies utilisées" className="relative overflow-hidden py-16">
      {/* Ruban sombre, derrière */}
      <div className="absolute inset-x-[-5%] top-1/2 -translate-y-1/2 rotate-[2.5deg] border-y border-line bg-surface-2 py-4">
        <div className="animate-marquee-reverse flex w-max">
          {[...tools, ...tools].map((name, i) => (
            <span key={i} className="flex items-center gap-6 pr-6 text-lg font-semibold uppercase tracking-[0.05em] text-muted">
              {brandName(name)}
              <span className="text-accent">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* Ruban ambre, devant, avec les logos */}
      <div className="relative -rotate-[2deg] bg-accent py-3.5 shadow-[0_20px_50px_-20px] shadow-accent/50">
        <div className="animate-marquee flex w-max hover:[animation-play-state:paused]">
          {[...tools, ...tools].map((name, i) => (
            <span key={i} className="group flex items-center gap-3 pr-10">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-sm transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
                <LogoMark name={name} size={22} />
              </span>
              <span className="text-xl font-bold uppercase tracking-[0.02em] text-accent-fg">
                {brandName(name)}
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
