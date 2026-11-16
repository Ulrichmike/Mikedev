"use client";

import { useEffect, type ReactNode } from "react";

import { useModal } from "@/context/ModalContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Background } from "@/components/ui/Background";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { RevealObserver } from "@/components/ui/RevealObserver";
import { siWhatsapp } from "simple-icons";
import { LogoSprite } from "@/components/ui/TechLogo";

/** Structure commune à toutes les pages (accueil + études de cas). */
export function SiteShell({ children }: { children: ReactNode }) {
  const { profile } = useModal();

  // Un mot pour les curieux qui ouvrent la console
  useEffect(() => {
    console.log(
      "%cMike Weda%c\nVous lisez le code source ? Appuyez sur ⌘K puis ouvrez le terminal — tapez `hire`.",
      "font: 700 22px system-ui; color: #d4471b;",
      "font: 12px ui-monospace, monospace; color: #8a8378;",
    );
  }, []);

  return (
    <div className="relative min-h-screen bg-canvas font-sans text-ink antialiased">
      <SmoothScroll />
      <RevealObserver />
      <LogoSprite />
      <Background />
      <Header profile={profile} />
      {/* Fondu d'entrée de page en CSS (opacité seule : aucun transform,
          pour ne pas casser les éléments position: fixed). En CSS plutôt
          qu'en JS pour ne pas masquer le contenu avant l'hydratation. */}
      <main className="page-in relative z-10">{children}</main>
      <div className="relative z-10">
        <Footer profile={profile} />
      </div>

      {/* Bouton WhatsApp flottant (affiché dès qu'un numéro est renseigné) */}
      {profile.whatsapp && (
        <a
          href={`https://wa.me/${profile.whatsapp}`}
          target="_blank"
          rel="noreferrer noopener"
          aria-label="Écrire sur WhatsApp"
          className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-8px_rgba(37,211,102,0.7)] transition-transform hover:scale-110"
        >
          <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">
            <path d={siWhatsapp.path} />
          </svg>
        </a>
      )}
    </div>
  );
}
