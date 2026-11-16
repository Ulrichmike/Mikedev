"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";

import { SECTOR_LABELS, STATUS_LABELS } from "@/data/projects";
import { ProjectCover } from "@/components/ui/ProjectCover";
import { BrowserFrame, PhoneFrame } from "@/components/ui/Devices";
import { Reveal, EASE } from "@/components/ui/Reveal";
import { Gallery } from "./Gallery";
import { TechChip } from "@/components/ui/TechLogo";
import type { Project } from "@/types";

const IS_DEV = process.env.NODE_ENV !== "production";

/**
 * Étude de cas courte : une phrase, le produit en images, le problème et
 * la solution en une ligne chacun, ce qui est livré, puis un appel à l'action.
 */
export function CaseStudyView({ project, next }: { project: Project; next: Project }) {
  const reduce = useReducedMotion();
  const mobile = project.visuals.find((v) => v.kind === "mobile" && v.src)?.src;

  const meta = [
    { label: "Secteur", value: SECTOR_LABELS[project.sector] },
    { label: "Statut", value: project.status && STATUS_LABELS[project.status] },
    { label: "Pour", value: project.audience },
    { label: "Année", value: project.year },
  ].filter((m): m is { label: string; value: string } => Boolean(m.value));

  const missing = project.visuals.filter((v) => !v.src).length;

  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: EASE, delay },
  });

  return (
    <article className="relative overflow-hidden pt-32">
      {/* Halo teinté par le projet */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[700px] w-[1100px] -translate-x-1/2 rounded-full blur-3xl"
        style={{ background: `radial-gradient(closest-side, ${project.color}45, transparent)` }}
      />

      <div className="mx-auto max-w-6xl px-5">
        <motion.div {...fade(0)}>
          <Link href="/#projets" className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink">
            <ArrowLeft className="h-4 w-4" /> Tous les projets
          </Link>
        </motion.div>

        <motion.div {...fade(0.05)} className="mt-8 flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full border border-line bg-surface px-2.5 py-1 font-mono text-muted">{project.index}</span>
          <span className="rounded-full border border-line bg-surface px-2.5 py-1 text-muted">{SECTOR_LABELS[project.sector]}</span>
          {project.url && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-emerald-600 dark:text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> En ligne
            </span>
          )}
        </motion.div>

        <motion.h1
          {...fade(0.1)}
          className="text-shine mt-5 text-5xl font-semibold leading-[1] tracking-[-0.05em] sm:text-7xl"
        >
          {project.name}
        </motion.h1>
        <motion.p {...fade(0.15)} className="mt-5 max-w-2xl text-xl leading-snug text-ink/85 sm:text-2xl">
          {project.short}
        </motion.p>

        <motion.div {...fade(0.2)} className="mt-8 flex flex-wrap gap-3">
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer noopener"
              className="btn-shine inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-fg shadow-[0_0_40px_-10px] shadow-accent/60 transition-transform hover:scale-[1.03]"
            >
              {project.urlLabel ?? "Visiter le site"} <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
          <Link
            href="/#configurateur"
            className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-5 py-3 text-sm font-semibold transition-colors hover:border-ink/30"
          >
            Un projet similaire ? <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>

        {/* Visuel phare */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: EASE, delay: 0.25 }}
          className="relative mt-14"
        >
          {project.heroVisual ? (
            <>
              <BrowserFrame src={project.heroVisual} full={project.fullVisual} alt={`${project.name} — page d'accueil`} url={project.url} sizes="(max-width: 1200px) 100vw, 1100px" preload />
              {mobile && (
                <PhoneFrame
                  src={mobile}
                  alt={`${project.name} sur mobile`}
                  className="absolute -bottom-10 -right-2 hidden w-[20%] md:block lg:-right-8"
                />
              )}
            </>
          ) : (
            <ProjectCover project={project} priority className="aspect-[16/9] w-full rounded-2xl" sizes="100vw" />
          )}
        </motion.div>

        {/* Fiche courte */}
        <dl className="mt-20 flex flex-wrap gap-x-10 gap-y-4 border-y border-line py-5">
          {meta.map((m) => (
            <div key={m.label}>
              <dt className="label">{m.label}</dt>
              <dd className="mt-1 text-sm">{m.value}</dd>
            </div>
          ))}
        </dl>

        {IS_DEV && missing > 0 && (
          <p className="mt-4 rounded-xl border border-dashed border-accent/50 bg-accent/5 p-4 text-sm text-muted">
            Dev : {missing} capture(s) à fournir dans src/data/projects.ts
          </p>
        )}

        {/* Problème → solution, une ligne chacun */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          <Reveal className="card p-7">
            <p className="label">Le problème</p>
            <p className="mt-3 text-lg leading-relaxed">{project.problem[0]}</p>
          </Reveal>
          <Reveal delay={0.08} className="card border-accent/30 p-7">
            <p className="label">La solution</p>
            <p className="mt-3 text-lg leading-relaxed">{project.vision[0]}</p>
          </Reveal>
        </div>

        {/* Livré */}
        {project.results && project.results.length > 0 && (
          <Reveal className="mt-4">
            <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {project.results.slice(0, 4).map((r) => (
                <li key={r} className="flex gap-3 rounded-2xl border border-line bg-surface/60 p-4">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-accent/20 text-accent">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-ink/90">{r}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        )}

        {/* Galerie */}
        {project.visuals.some((v) => v.src) && (
          <section className="mt-20">
            <Reveal>
              <h2 className="mb-8 text-3xl font-semibold tracking-[-0.03em]">En images</h2>
            </Reveal>
            <Gallery project={project} />
          </section>
        )}

        {/* Fonctionnalités + stack, en pastilles */}
        <div className="mt-20 grid grid-cols-1 gap-10 md:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <h2 className="text-2xl font-semibold tracking-[-0.03em]">Fonctionnalités</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {project.features.map((f) => (
                <li key={f.title} className="rounded-xl border border-line bg-surface px-3.5 py-2 text-sm">
                  {f.title}
                </li>
              ))}
            </ul>
          </Reveal>
          {project.stack?.length ? (
            <Reveal delay={0.08}>
              <h2 className="text-2xl font-semibold tracking-[-0.03em]">Technologies</h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((t) => (
                  <li key={t}>
                    <TechChip name={t} />
                  </li>
                ))}
              </ul>
            </Reveal>
          ) : null}
        </div>

        {/* Appel à l'action */}
        <Reveal className="relative mt-20 overflow-hidden rounded-[2rem] bg-accent px-7 py-10 text-accent-fg md:px-12 md:py-14">
          <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-white/25 blur-3xl" />
          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <p className="text-3xl font-semibold leading-tight tracking-[-0.04em] md:text-4xl">
              Vous voulez un produit comme {project.name} ?
            </p>
            <Link
              href="/#configurateur"
              className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-black/90 py-3 pl-5 pr-2 text-sm font-semibold text-white md:self-auto"
            >
              Composer mon projet
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-accent-fg transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </Reveal>

        {/* Projet suivant */}
        <Link href={`/projets/${next.slug}`} className="card group mt-6 block overflow-hidden">
          <div className="flex items-center justify-between gap-6 p-7 md:p-9">
            <div>
              <p className="label">Projet suivant</p>
              <p className="mt-2 text-3xl font-semibold tracking-[-0.04em] md:text-4xl">{next.name}</p>
              <p className="mt-1 text-muted">{next.short}</p>
            </div>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent text-accent-fg transition-transform duration-500 group-hover:rotate-[-45deg]">
              <ArrowRight className="h-5 w-5" />
            </span>
          </div>
          {next.heroVisual ? (
            <div className="relative mx-7 aspect-[16/6] overflow-hidden rounded-t-xl border border-b-0 border-line md:mx-9">
              <Image
                src={next.heroVisual}
                alt=""
                fill
                sizes="100vw"
                className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
          ) : (
            <ProjectCover project={next} showTitle={false} className="mx-7 aspect-[16/6] rounded-t-xl md:mx-9" />
          )}
        </Link>
      </div>
      <div className="h-24" />
    </article>
  );
}
