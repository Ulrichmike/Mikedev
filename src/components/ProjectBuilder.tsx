"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useInView } from "motion/react";
import {
  AppWindow,
  ArrowRight,
  ArrowUpRight,
  Check,
  CreditCard,
  Download,
  ImageIcon,
  Languages,
  LayoutDashboard,
  Mail,
  MapPin,
  MessageCircle,
  Monitor,
  QrCode,
  Repeat,
  ShoppingBag,
  Smartphone,
  Sparkles,
  UserRound,
  type LucideIcon,
} from "lucide-react";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, EASE } from "@/components/ui/Reveal";
import { getProject } from "@/data/projects";
import { initialProfile } from "@/data/portfolioData";
import {
  PROJECT_BRIEF_EVENT,
  PROJECT_TYPES,
  type ProjectBrief,
} from "@/lib/events";
import { scrollToId } from "@/lib/smooth-scroll";
import type { Project } from "@/types";

const TYPE_ICONS: Record<(typeof PROJECT_TYPES)[number], LucideIcon> = {
  "Site vitrine": Monitor,
  "E-commerce": ShoppingBag,
  "App web": AppWindow,
  SaaS: LayoutDashboard,
  Autre: Sparkles,
};

/**
 * Chaque besoin renvoie aux projets où il a réellement été livré
 * (cf. src/data/projects.ts). Ne rien ajouter qui n'existe pas.
 */
const NEEDS: {
  id: string;
  label: string;
  Icon: LucideIcon;
  proof: string[];
}[] = [
  {
    id: "momo",
    label: "Paiement Mobile Money",
    Icon: Smartphone,
    proof: ["eventage", "learning-academy"],
  },
  {
    id: "card",
    label: "Paiement carte / PayPal",
    Icon: CreditCard,
    proof: ["africa-elite-club", "learning-academy"],
  },
  {
    id: "shop",
    label: "Boutique en ligne",
    Icon: ShoppingBag,
    proof: ["africa-elite-club"],
  },
  {
    id: "accounts",
    label: "Comptes utilisateurs",
    Icon: UserRound,
    proof: ["learning-academy", "eventage"],
  },
  {
    id: "subs",
    label: "Abonnements",
    Icon: Repeat,
    proof: ["learning-academy", "eventage"],
  },
  {
    id: "admin",
    label: "Tableau d'administration",
    Icon: LayoutDashboard,
    proof: ["learning-academy", "eventage"],
  },
  {
    id: "i18n",
    label: "Site bilingue FR / EN",
    Icon: Languages,
    proof: ["learning-academy", "africa-elite-club"],
  },
  {
    id: "whatsapp",
    label: "Contact WhatsApp",
    Icon: MessageCircle,
    proof: ["learning-academy", "eventage", "spacekit"],
  },
  {
    id: "qr",
    label: "Billetterie & QR codes",
    Icon: QrCode,
    proof: ["eventage"],
  },
  {
    id: "map",
    label: "Carte & géolocalisation",
    Icon: MapPin,
    proof: ["road-alert"],
  },
  {
    id: "app",
    label: "Application installable",
    Icon: Download,
    proof: ["road-alert"],
  },
  {
    id: "visuals",
    label: "Visuels réseaux sociaux",
    Icon: ImageIcon,
    proof: ["spacekit"],
  },
];

const TIMINGS = ["Dès que possible", "1 à 3 mois", "Pas pressé"];

/**
 * Le configurateur : le visiteur compose son projet et voit, en direct,
 * les produits où j'ai déjà construit ce qu'il demande. Le brief part
 * ensuite pré-rempli dans le formulaire de contact.
 */
export function ProjectBuilder() {
  const [type, setType] = useState("");
  const [needs, setNeeds] = useState<string[]>([]);
  const [timing, setTiming] = useState("");
  const choicesRef = useRef<HTMLDivElement>(null);
  const choicesInView = useInView(choicesRef, { margin: "-30% 0px -30% 0px" });

  const toggle = (id: string) =>
    setNeeds((cur) =>
      cur.includes(id) ? cur.filter((n) => n !== id) : [...cur, id],
    );

  const chosen = useMemo(
    () => NEEDS.filter((n) => needs.includes(n.id)),
    [needs],
  );

  // Projets qui prouvent les besoins choisis, du plus pertinent au moins pertinent
  const matches = useMemo(() => {
    const map = new Map<string, string[]>();
    for (const n of chosen)
      for (const slug of n.proof)
        map.set(slug, [...(map.get(slug) ?? []), n.label]);
    const list: { project: Project; labels: string[] }[] = [];
    for (const [slug, labels] of map) {
      const project = getProject(slug);
      if (project) list.push({ project, labels });
    }
    return list.sort((a, b) => b.labels.length - a.labels.length);
  }, [chosen]);

  const message = [
    type && `Type de projet : ${type}`,
    chosen.length > 0 && `Besoins : ${chosen.map((n) => n.label).join(", ")}`,
    timing && `Délai : ${timing}`,
  ]
    .filter(Boolean)
    .join("\n");

  const ready = Boolean(type || chosen.length);

  const send = () => {
    const brief: ProjectBrief = { type: type || "Autre", message };
    window.dispatchEvent(
      new CustomEvent(PROJECT_BRIEF_EVENT, { detail: brief }),
    );
    scrollToId("contact");
  };

  const mailto = `mailto:${initialProfile.email}?subject=${encodeURIComponent(
    `Projet${type ? ` ${type}` : ""}`,
  )}&body=${encodeURIComponent(`${message}\n\nMon projet en quelques mots :\n`)}`;

  const chip = (active: boolean) =>
    `inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-medium transition-all duration-300 ${
      active
        ? "border-accent bg-accent text-accent-fg shadow-[0_8px_30px_-12px] shadow-accent"
        : "border-line bg-canvas/50 text-muted hover:-translate-y-0.5 hover:border-ink/25 hover:text-ink"
    }`;

  return (
    <section id="configurateur" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          label="Votre projet"
          title={
            <>
              Composez votre projet.{" "}
              <span className="text-muted">
                Je vous montre où je l&apos;ai déjà fait.
              </span>
            </>
          }
        />

        <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-[1.2fr_1fr] lg:items-start">
          {/* Choix */}
          <div ref={choicesRef}>
            <Reveal className="card space-y-9 p-6 md:p-8">
              <Step n={1} title="Quel type de projet ?">
                <div className="flex flex-wrap gap-2">
                  {PROJECT_TYPES.map((t) => {
                    const Icon = TYPE_ICONS[t];
                    return (
                      <button
                        key={t}
                        type="button"
                        aria-pressed={type === t}
                        onClick={() => setType(type === t ? "" : t)}
                        className={chip(type === t)}
                      >
                        <Icon className="h-4 w-4" />
                        {t}
                      </button>
                    );
                  })}
                </div>
              </Step>

              <Step n={2} title="De quoi avez-vous besoin ?">
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {NEEDS.map(({ id, label, Icon }) => {
                    const on = needs.includes(id);
                    return (
                      <button
                        key={id}
                        type="button"
                        aria-pressed={on}
                        onClick={() => toggle(id)}
                        className={`group flex items-center gap-3 rounded-xl border px-3.5 py-3 text-left text-sm transition-all duration-300 ${
                          on
                            ? "border-accent/70 bg-accent/10 text-ink"
                            : "border-line bg-canvas/40 text-muted hover:border-ink/25 hover:text-ink"
                        }`}
                      >
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
                            on
                              ? "bg-accent text-accent-fg"
                              : "bg-surface-2 text-ink/70 group-hover:text-ink"
                          }`}
                        >
                          {on ? (
                            <Check className="h-4 w-4" />
                          ) : (
                            <Icon className="h-4 w-4" />
                          )}
                        </span>
                        <span className="font-medium">{label}</span>
                      </button>
                    );
                  })}
                </div>
              </Step>

              <Step n={3} title="Pour quand ?">
                <div className="flex flex-wrap gap-2">
                  {TIMINGS.map((t) => (
                    <button
                      key={t}
                      type="button"
                      aria-pressed={timing === t}
                      onClick={() => setTiming(timing === t ? "" : t)}
                      className={chip(timing === t)}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </Step>
            </Reveal>
          </div>

          {/* Brief en direct */}
          <Reveal delay={0.1} className="scroll-mt-28 lg:sticky lg:top-28">
            <div id="brief" />
            <div className="glow-border relative overflow-hidden rounded-[1.75rem] border border-line bg-surface p-6 md:p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--accent-color)_30%,transparent),transparent)]"
              />
              <div className="relative" aria-live="polite">
                <p className="label">Votre brief</p>
                <p className="mt-3 text-2xl font-semibold tracking-[-0.03em]">
                  {type || "Projet sur mesure"}
                  {timing && (
                    <span className="text-muted">
                      {" "}
                      · {timing.toLowerCase()}
                    </span>
                  )}
                </p>

                <div className="mt-4 flex min-h-8 flex-wrap gap-1.5">
                  {chosen.length === 0 ? (
                    <span className="text-sm text-muted">
                      Cochez vos besoins : les projets correspondants
                      apparaissent ici.
                    </span>
                  ) : (
                    <AnimatePresence initial={false}>
                      {chosen.map((n) => (
                        <motion.span
                          key={n.id}
                          layout
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          transition={{ duration: 0.3, ease: EASE }}
                          className="rounded-lg bg-accent/15 px-2.5 py-1 text-xs font-medium text-accent-ink"
                        >
                          {n.label}
                        </motion.span>
                      ))}
                    </AnimatePresence>
                  )}
                </div>

                {/* Preuves */}
                {matches.length > 0 && (
                  <p className="mt-7 text-sm font-medium">
                    Déjà construit dans{" "}
                    {matches.length === 1
                      ? "ce projet"
                      : `ces ${matches.length} projets`}{" "}
                    :
                  </p>
                )}
                <ul className="mt-3 space-y-2">
                  <AnimatePresence initial={false}>
                    {matches.map(({ project, labels }) => (
                      <motion.li
                        key={project.slug}
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.4, ease: EASE }}
                      >
                        <Link
                          href={`/projets/${project.slug}`}
                          className="group flex items-center gap-3 rounded-xl border border-line bg-canvas/50 p-2 pr-3 transition-colors hover:border-accent/50"
                        >
                          <span className="relative h-11 w-16 shrink-0 overflow-hidden rounded-lg border border-line bg-surface-2">
                            {project.heroVisual && (
                              <Image
                                src={project.heroVisual}
                                alt=""
                                fill
                                sizes="64px"
                                className="object-cover object-top"
                              />
                            )}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block font-semibold">
                              {project.name}
                            </span>
                            <span className="block truncate text-xs text-muted">
                              {labels.join(" · ")}
                            </span>
                          </span>
                          <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                        </Link>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>

                <div className="mt-7 flex flex-col gap-2 sm:flex-row">
                  <button
                    type="button"
                    onClick={send}
                    disabled={!ready}
                    className="btn-shine group flex flex-1 items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3.5 text-[15px] font-semibold text-accent-fg shadow-[0_0_40px_-12px] shadow-accent/70 transition-all hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
                  >
                    Envoyer ce brief
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                  <a
                    href={ready ? mailto : undefined}
                    aria-disabled={!ready}
                    className={`flex items-center justify-center gap-2 rounded-xl border border-line px-5 py-3.5 text-sm font-semibold transition-colors hover:border-ink/30 ${
                      ready ? "" : "pointer-events-none opacity-40"
                    }`}
                  >
                    <Mail className="h-4 w-4" />
                    Par email
                  </a>
                </div>
                <p className="mt-3 text-center text-xs text-muted">
                  Sans engagement · Le brief arrive pré-rempli
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
      <MobileBriefBar show={choicesInView && ready} count={matches.length} />
    </section>
  );
}

/** Mobile : le brief est sous la liste, cette barre le rappelle. */
function MobileBriefBar({ show, count }: { show: boolean; count: number }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          onClick={() => scrollToId("brief")}
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="fixed inset-x-4 bottom-4 z-40 flex items-center justify-between rounded-2xl bg-accent px-5 py-3.5 text-left text-sm font-semibold text-accent-fg shadow-2xl shadow-black/40 lg:hidden"
        >
          {count > 0
            ? `${count} projet${count > 1 ? "s" : ""} correspond${count > 1 ? "ent" : ""} à votre besoin`
            : "Voir mon brief"}
          <ArrowRight className="h-4 w-4 rotate-90" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

function Step({
  n,
  title,
  children,
}: {
  n: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset>
      <legend className="mb-4 flex items-center gap-3 text-lg font-semibold tracking-[-0.02em]">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent/15 font-mono text-sm text-accent">
          {n}
        </span>
        {title}
      </legend>
      {children}
    </fieldset>
  );
}
