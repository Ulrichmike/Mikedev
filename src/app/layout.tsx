import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";

import { ThemeProvider } from "@/context/ThemeContext";
import { ModalProvider } from "@/context/ModalContext";
import { Loader } from "@/components/ui/Loader";

import "./globals.css";

/* ============================================================
 * CHARGEMENT DES POLICES (auto-hébergées, 0 requête Google)
 * ============================================================ */
const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

/* ============================================================
 * MÉTADONNÉES
 * ============================================================ */
export const metadata: Metadata = {
  // Définir NEXT_PUBLIC_SITE_URL en production (ex. https://mikeweda.dev)
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: {
    default: "Mike Weda · Digital Product Builder",
    template: "%s · Mike Weda",
  },
  description:
    "I design, engineer and build digital products that solve real-world problems. Product engineering, SaaS et développement full-stack depuis Douala, Cameroun.",
  keywords: [
    "Digital Product Builder",
    "Product Engineering",
    "Développeur Full-Stack",
    "SaaS",
    "Next.js",
    "React",
    "Douala",
    "Cameroun",
  ],
  authors: [{ name: "Mike Weda" }],
  creator: "Mike Weda",
  openGraph: {
    title: "Mike Weda · Digital Product Builder",
    description:
      "I design, engineer and build digital products that solve real-world problems.",
    type: "website",
    locale: "fr_FR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mike Weda · Digital Product Builder",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
    { media: "(prefers-color-scheme: light)", color: "#fafaf9" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      className={`${geist.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var mode = localStorage.getItem('mw_theme_mode') === 'light' ? 'light' : 'dark';
                  var root = document.documentElement;
                  root.classList.add(mode, 'js');
                  root.setAttribute('data-theme', mode);
                  // Écran de chargement : une seule fois par session
                  if (sessionStorage.getItem('mw_loader_seen')) {
                    root.setAttribute('data-loader', 'off');
                  } else {
                    root.setAttribute('data-loader', 'on');
                    sessionStorage.setItem('mw_loader_seen', '1');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="bg-noise">
        <Loader />
        <ThemeProvider>
          <ModalProvider>{children}</ModalProvider>
        </ThemeProvider>
        {/* Mesure d'audience (active une fois déployé sur Vercel) */}
        <Analytics />
      </body>
    </html>
  );
}
