"use client";

import { useEffect } from "react";
import Link from "next/link";

/** Erreur inattendue : message clair + possibilité de réessayer. */
export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-canvas px-5 text-center text-ink">
      <p className="font-mono text-sm text-accent">Oups</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
        Quelque chose s&apos;est mal passé.
      </h1>
      <p className="mt-4 max-w-md text-muted">
        Ce n&apos;est pas vous, c&apos;est le site. Réessayez, ou revenez à l&apos;accueil.
      </p>
      <div className="mt-8 flex gap-3">
        <button
          type="button"
          onClick={reset}
          className="rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-fg"
        >
          Réessayer
        </button>
        <Link href="/" className="rounded-xl border border-line px-5 py-3 text-sm font-semibold">
          Accueil
        </Link>
      </div>
    </main>
  );
}
