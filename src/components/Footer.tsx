// src/components/Footer.tsx

import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons/BrandIcons";
import type { UserProfile } from "@/types";
import { BackToTopButton } from "./BackToTopButton";
import { BrandMark, Wordmark } from "@/components/ui/Brand";

const NAV = [
  { href: "/#projets", label: "Projets" },
  { href: "/#configurateur", label: "Votre projet" },
  { href: "/#services", label: "Services" },
  { href: "/#a-propos", label: "À propos" },
  { href: "/#contact", label: "Contact" },
  { href: "/confidentialite", label: "Confidentialité" },
];

export function Footer({ profile }: { profile: UserProfile }) {
  const socials = [
    { href: profile.linkedin, label: "LinkedIn" },
    { href: profile.github, label: "GitHub" },
    { href: profile.twitter, label: "X" },
  ].filter((s) => s.href);

  return (
    <footer className="overflow-hidden border-t border-line">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-5 py-12 text-sm md:grid-cols-4">
        <div className="col-span-2 md:col-span-1">
          <Link href="/#top" className="flex items-center gap-2.5">
            <BrandMark size={32} />
            <Wordmark />
          </Link>
          <p className="mt-3 text-muted">
            {profile.name} · {profile.title} — {profile.city}, {profile.country}
          </p>
        </div>
        <nav aria-label="Pied de page">
          <ul className="space-y-2 text-muted">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="transition-colors hover:text-ink">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="space-y-2 text-muted">
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noreferrer noopener" className="transition-colors hover:text-ink">
                {s.label} ↗
              </a>
            </li>
          ))}
        </ul>
        <div className="col-span-2 text-muted md:col-span-1">
          <p>
            Astuce : <kbd className="rounded-md border border-line bg-surface px-1.5 py-0.5 font-mono text-xs text-ink">⌘K</kbd>{" "}
            ouvre la palette de commandes. Il y a un terminal caché.
          </p>
          <div className="mt-4">
            <BackToTopButton />
          </div>
        </div>
      </div>

      {/* Contacts ronds + bouton « Démarrer » */}
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 pb-6">
        <div className="flex gap-2">
          {[
            { href: `mailto:${profile.email}`, label: "Email", Icon: Mail },
            { href: profile.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
            { href: profile.github, label: "GitHub", Icon: GithubIcon },
          ].map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel="noreferrer noopener"
              aria-label={label}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-muted transition-all hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>
        <Link
          href="/#contact"
          className="group flex h-28 w-28 shrink-0 flex-col items-center justify-center gap-1 rounded-full bg-accent text-sm font-semibold text-accent-fg shadow-[0_0_60px_-15px] shadow-accent transition-transform duration-500 hover:scale-105 md:h-36 md:w-36"
        >
          <ArrowUpRight className="h-6 w-6 transition-transform duration-500 group-hover:rotate-45" />
          Démarrer
        </Link>
      </div>

      {/* Signature : les lettres s'éclairent sous le curseur */}
      <p
        aria-hidden="true"
        data-torch
        className="text-torch select-none whitespace-nowrap text-center text-[17vw] font-semibold leading-[0.8] tracking-[-0.07em]"
      >
        {profile.name}
      </p>

      <p className="mx-auto max-w-6xl px-5 py-6 text-xs text-muted">
        © {new Date().getFullYear()} {profile.name}. Conçu et codé à {profile.city}.
      </p>
    </footer>
  );
}
