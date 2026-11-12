"use client";

import { useEffect, type ReactNode } from "react";

import { useModal } from "@/context/ModalContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Background } from "@/components/ui/Background";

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
      <Background />
      <Header profile={profile} />
      {/* Fondu d'entrée de page en CSS (opacité seule : aucun transform,
          pour ne pas casser les éléments position: fixed). En CSS plutôt
          qu'en JS pour ne pas masquer le contenu avant l'hydratation. */}
      <main className="page-in relative z-10">{children}</main>
      <div className="relative z-10">
        <Footer profile={profile} />
      </div>
    </div>
  );
}
