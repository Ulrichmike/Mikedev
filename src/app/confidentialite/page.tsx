import type { Metadata } from "next";
import Link from "next/link";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { initialProfile } from "@/data/portfolioData";

export const metadata: Metadata = {
  title: "Confidentialité",
  description: "Informations sur les données collectées via le formulaire de contact du portfolio.",
  alternates: { canonical: "/confidentialite" },
};

export default function PrivacyPage() {
  return (
    <div className="relative min-h-screen bg-canvas font-sans text-ink">
      <Header profile={initialProfile} />
      <main className="mx-auto max-w-3xl px-5 pb-24 pt-32">
        <p className="label">Protection des données</p>
        <h1 className="mt-4 text-5xl font-semibold tracking-[-0.04em]">Confidentialité</h1>

        <div className="mt-10 space-y-8 leading-relaxed text-ink/85">
          <section>
            <h2 className="text-2xl font-semibold">Informations collectées</h2>
            <p className="mt-3 text-muted">
              Lorsque vous utilisez le formulaire de contact, les informations suivantes peuvent être envoyées à Mike Weda : nom, adresse e-mail, type de projet, préférence de contact et contenu du message.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold">Finalité</h2>
            <p className="mt-3 text-muted">
              Ces données servent uniquement à examiner votre demande, à vous répondre et à préparer, le cas échéant, un échange professionnel.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold">Transmission</h2>
            <p className="mt-3 text-muted">
              Les demandes sont acheminées par le service e-mail Resend. Elles ne sont pas utilisées à des fins publicitaires et ne sont pas revendues.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold">Conservation et vos droits</h2>
            <p className="mt-3 text-muted">
              Les échanges peuvent être conservés dans la messagerie professionnelle pendant la durée nécessaire au suivi de la demande. Vous pouvez demander l&apos;accès, la rectification ou la suppression de vos informations via le formulaire ou à l&apos;adresse suivante : <a className="underline" href={`mailto:${initialProfile.email}`}>{initialProfile.email}</a>.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold">Mesure d&apos;audience</h2>
            <p className="mt-3 text-muted">
              Le site utilise les analyses Vercel pour mesurer l&apos;usage agrégé du portfolio. Vous pouvez désactiver les mesures disponibles dans les paramètres de votre navigateur.
            </p>
          </section>
        </div>

        <Link href="/" className="mt-10 inline-flex rounded-xl border border-line px-5 py-3 text-sm font-semibold">
          Retour à l&apos;accueil
        </Link>
      </main>
      <Footer profile={initialProfile} />
    </div>
  );
}
