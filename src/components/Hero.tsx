"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";

import { LocalTime } from "@/components/ui/LocalTime";
import { BrandMark } from "@/components/ui/Brand";
import { GithubIcon, LinkedinIcon } from "@/components/icons/BrandIcons";
import type { UserProfile } from "@/types";

/**
 * Hero « affiche » (inspiré de jk.nameksociety.com) : le nom en très grand,
 * le portrait au centre devant le nom, un badge rond qui tourne, le titre
 * en bas à gauche et les réseaux en bas à droite.
 * Les entrées sont en CSS (pas d'attente du JavaScript) ; seuls la parallaxe
 * souris et le scroll utilisent Motion.
 */
export function Hero({ profile }: { profile: UserProfile }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [first, ...rest] = profile.name.toUpperCase().split(" ");
  const last = rest.join(" ");

  // Parallaxe souris (portrait et nom bougent en sens opposés)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spring = { stiffness: 60, damping: 18, mass: 0.6 };
  const portraitX = useSpring(useTransform(mx, [-0.5, 0.5], [18, -18]), spring);
  const portraitY = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), spring);
  const nameX = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), spring);

  // Au scroll : le nom remonte, le portrait s'éloigne doucement
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const nameY = useTransform(scrollYProgress, [0, 1], ["0%", "-35%"]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const socials = [
    { href: profile.github, label: "GitHub", Icon: GithubIcon },
    { href: profile.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
    { href: `mailto:${profile.email}`, label: "Email", Icon: Mail },
  ];

  const d = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

  return (
    <section id="top" ref={ref} onMouseMove={onMove} className="relative px-3 pb-4 pt-20 sm:px-4">
      <div className="relative mx-auto flex min-h-[calc(100svh-6rem)] max-w-[1500px] flex-col overflow-hidden rounded-[2rem] border border-line bg-surface/50 md:rounded-[2.5rem]">
        {/* Halo ambre derrière le portrait */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-1/2 h-[70%] w-[60%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--accent-color)_30%,transparent),transparent)]"
        />

        {/* Bandeau haut de carte */}
        <div className="relative z-20 flex items-center justify-between gap-4 px-5 pt-5 md:px-8 md:pt-7">
          <span
            style={d(0)}
            className="fade-up inline-flex items-center gap-2 rounded-full border border-line bg-canvas/60 px-3.5 py-1.5 text-xs backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {profile.available ? "Disponible pour de nouveaux projets" : "En mission"}
          </span>
          <span style={d(0.05)} className="fade-up hidden font-mono text-xs text-muted sm:block">
            {profile.city} · <LocalTime /> {profile.timezoneLabel}
          </span>
        </div>

        {/* Nom géant : prénom en contour, nom plein */}
        <motion.h1
          aria-label={`${profile.name} — ${profile.title}`}
          style={reduce ? undefined : { x: nameX, y: nameY }}
          className="pointer-events-none relative z-20 mt-6 select-none whitespace-nowrap text-center text-[clamp(3.2rem,15vw,15rem)] font-bold leading-[0.85] tracking-[-0.04em] md:mt-8"
        >
          {[first, last].map((word, wi) => (
            <span key={word} aria-hidden="true" className={wi === 0 ? "text-outline" : "text-ink"}>
              {word.split("").map((ch, ci) => (
                <span key={ci} className="inline-block overflow-hidden align-bottom">
                  <span className="reveal-word" style={d(0.05 + (wi * 4 + ci) * 0.05)}>
                    {ch}
                  </span>
                </span>
              ))}
              {wi === 0 && " "}
            </span>
          ))}
        </motion.h1>

        {/* Portrait au centre, devant le nom */}
        <motion.div
          style={reduce ? undefined : { x: portraitX, y: portraitY, scale: portraitScale }}
          className="pointer-events-none relative z-10 mx-auto -mt-6 h-[360px] w-[88%] md:absolute md:inset-x-0 md:bottom-0 md:mt-0 md:h-[80%] md:w-[min(600px,82vw)]"
        >
          <div style={d(0.35)} className="fade-up group pointer-events-auto relative h-full w-full">
            <Image
              src={profile.avatarUrl}
              alt={`Portrait de ${profile.name}`}
              fill
              preload
              sizes="(max-width: 768px) 82vw, 560px"
              className="portrait-fade object-cover object-top grayscale transition-[filter] duration-700 group-hover:grayscale-0"
            />
          </div>
        </motion.div>

        {/* Badge rond qui tourne */}
        <div
          style={d(0.6)}
          className="fade-up absolute right-[8%] top-[34%] z-20 hidden h-28 w-28 md:block lg:right-[18%] lg:top-[38%]"
        >
          <svg viewBox="0 0 100 100" className="animate-spin-slow h-full w-full text-ink" aria-hidden="true">
            <defs>
              <path id="badge-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
            </defs>
            <text className="fill-current font-mono text-[9.5px] uppercase tracking-[0.32em]">
              <textPath href="#badge-circle">{profile.title} · {profile.city} ·</textPath>
            </text>
          </svg>
          <span className="absolute inset-0 m-auto h-11 w-11">
            <BrandMark size={44} blink />
          </span>
        </div>

        {/* Bas gauche : titre + actions */}
        <div className="relative z-20 -mt-10 flex flex-col gap-8 px-5 pb-6 md:mt-auto md:flex-row md:items-end md:justify-between md:px-8 md:pb-8">
          <div className="max-w-sm">
            <p style={d(0.5)} className="fade-up label">
              {profile.domains[0]} · {profile.domains[1]}
            </p>
            <p style={d(0.55)} className="fade-up mt-3 text-3xl font-semibold tracking-[-0.03em] md:text-4xl">
              {profile.title}
            </p>
            <p style={d(0.6)} className="fade-up mt-3 text-[15px] leading-relaxed text-muted">
              Je conçois et développe des produits numériques qui résolvent de vrais problèmes, de
              l&apos;idée à la mise en production.
            </p>
            <div style={d(0.7)} className="fade-up mt-6 flex flex-wrap gap-3">
              <Link
                href="/#configurateur"
                className="btn-shine group inline-flex items-center gap-2 rounded-full bg-ink py-3 pl-5 pr-2 text-sm font-semibold text-canvas"
              >
                Composer mon projet
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-accent-fg transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
              <Link
                href="/#projets"
                className="group inline-flex items-center gap-2 rounded-full border border-line bg-canvas/60 px-5 py-3 text-sm font-semibold backdrop-blur"
              >
                Mes projets
                <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              </Link>
            </div>
          </div>

          {/* Bas droite : réseaux en pastilles décalées */}
          <ul className="hidden flex-col items-end gap-3 md:flex">
            {socials.map(({ href, label, Icon }, i) => (
              <li key={label} style={{ ...d(0.75 + i * 0.07), marginRight: `${(i % 2) * 22}px` }} className="fade-up">
                <a
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-canvas/70 px-4 py-2 text-sm font-medium backdrop-blur transition-all hover:-translate-x-1 hover:border-accent/60 hover:text-accent"
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
