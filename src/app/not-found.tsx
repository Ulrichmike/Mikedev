import Link from "next/link";

import { SiteShell } from "@/components/SiteShell";
import { projectsData } from "@/data/projects";

export const metadata = { title: "Page introuvable" };

/** 404 : on garde le visiteur dans le site plutôt que de le perdre. */
export default function NotFound() {
  return (
    <SiteShell>
      <section className="mx-auto flex min-h-[80vh] max-w-3xl flex-col items-center justify-center px-5 pt-32 text-center">
        <p className="font-mono text-sm text-accent">Erreur 404</p>
        <h1 className="text-shine mt-4 text-5xl font-semibold tracking-[-0.04em] sm:text-6xl">
          Cette page n&apos;existe pas.
        </h1>
        <p className="mt-5 text-lg text-muted">
          Le lien est peut-être ancien. Voici ce que vous cherchiez sans doute :
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {projectsData.map((p) => (
            <Link
              key={p.slug}
              href={`/projets/${p.slug}`}
              className="rounded-xl border border-line bg-surface px-4 py-2 text-sm transition-colors hover:border-accent/50 hover:text-accent"
            >
              {p.name}
            </Link>
          ))}
        </div>

        <Link
          href="/"
          className="btn-shine mt-10 inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-accent-fg"
        >
          Retour à l&apos;accueil
        </Link>
      </section>
    </SiteShell>
  );
}
