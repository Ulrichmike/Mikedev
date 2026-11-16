import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { AudioLines, Braces, FileText, Languages, MapPin, QrCode } from "lucide-react";
import {
  siCapacitor,
  siCloudinary,
  siFigma,
  siGreensock,
  siLeaflet,
  siMaplibre,
  siNeon,
  siNextdotjs,
  siNodedotjs,
  siPaypal,
  siPostgresql,
  siPrisma,
  siPwa,
  siReact,
  siResend,
  siStripe,
  siSupabase,
  siTailwindcss,
  siThreedotjs,
  siTypescript,
  siUpstash,
  siVercel,
  siZod,
} from "simple-icons";

/* ------------------------------------------------------------
 * Logos officiels : simple-icons (SVG des marques) ou fichiers
 * récupérés depuis les sites officiels (public/logos).
 * Les notions sans marque reçoivent une icône neutre.
 * ------------------------------------------------------------ */
type Logo =
  | { kind: "svg"; title: string; path: string; hex: string }
  | { kind: "img"; title: string; src: string }
  | { kind: "icon"; Icon: LucideIcon };

const svg = (i: { title: string; path: string; hex: string }): Logo => ({
  kind: "svg",
  title: i.title,
  path: i.path,
  hex: `#${i.hex}`,
});
const img = (title: string, src: string): Logo => ({ kind: "img", title, src });

/** Règles testées dans l'ordre sur le nom en minuscules. */
const RULES: [RegExp, Logo][] = [
  [/^react pdf/, { kind: "icon", Icon: FileText }],
  [/^react/, svg(siReact)],
  [/next-intl|i18n/, { kind: "icon", Icon: Languages }],
  [/^next/, svg(siNextdotjs)],
  [/typescript/, svg(siTypescript)],
  [/tailwind/, svg(siTailwindcss)],
  [/node/, svg(siNodedotjs)],
  [/prisma/, svg(siPrisma)],
  [/supabase/, svg(siSupabase)],
  [/neon/, svg(siNeon)],
  [/postgres/, svg(siPostgresql)],
  [/flutterwave/, img("Flutterwave", "/logos/flutterwave.png")],
  [/fapshi/, img("Fapshi", "/logos/fapshi.svg")],
  [/orange money/, img("Orange Money", "/logos/orange-money.svg")],
  [/mobile money|momo/, img("MTN MoMo", "/logos/momo.svg")],
  [/stripe/, svg(siStripe)],
  [/paypal/, svg(siPaypal)],
  [/rest|api/, { kind: "icon", Icon: Braces }],
  [/figma/, svg(siFigma)],
  [/canva/, img("Canva", "/logos/canva.png")],
  [/^motion|framer motion/, img("Motion", "/logos/motion.svg")],
  [/gsap|greensock/, svg(siGreensock)],
  [/three/, svg(siThreedotjs)],
  [/vercel/, svg(siVercel)],
  [/zod/, svg(siZod)],
  [/cloudinary/, svg(siCloudinary)],
  [/resend/, svg(siResend)],
  [/upstash|redis/, svg(siUpstash)],
  [/maplibre/, svg(siMaplibre)],
  [/leaflet/, svg(siLeaflet)],
  [/capacitor/, svg(siCapacitor)],
  [/pwa/, svg(siPwa)],
  [/qr/, { kind: "icon", Icon: QrCode }],
  [/géoloc|geoloc/, { kind: "icon", Icon: MapPin }],
  [/vocal|voix|speech/, { kind: "icon", Icon: AudioLines }],
];

export function findLogo(name: string): Logo | null {
  const n = name.toLowerCase();
  return RULES.find(([re]) => re.test(n))?.[1] ?? null;
}

/** Garde un seul nom par logo (ex. « Neon » et « Neon Auth » → un seul). */
export function uniqueByLogo(names: string[], brandsOnly = false): string[] {
  const seen = new Set<Logo | string>();
  return names.filter((n) => {
    const logo = findLogo(n);
    if (brandsOnly && (!logo || logo.kind === "icon")) return false;
    const key = logo ?? n;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/** Nom officiel de la marque si connu, sinon le nom fourni. */
export function brandName(name: string): string {
  const logo = findLogo(name);
  return logo && logo.kind !== "icon" ? logo.title : name;
}

/** Identifiant du symbole d'un logo dans le sprite. */
const symbolId = (title: string) => `logo-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

/**
 * Sprite SVG : chaque logo de marque n'est dessiné qu'UNE fois dans la page,
 * puis réutilisé partout via <use>. Évite de répéter les tracés (parfois
 * plusieurs Ko chacun) à chaque apparition. À rendre une fois par page.
 */
export function LogoSprite() {
  const seen = new Set<string>();
  const logos = RULES.map(([, l]) => l).filter((l): l is Extract<Logo, { kind: "svg" }> => {
    if (l.kind !== "svg" || seen.has(l.title)) return false;
    seen.add(l.title);
    return true;
  });
  return (
    <svg aria-hidden="true" width="0" height="0" style={{ position: "absolute" }}>
      {logos.map((l) => (
        <symbol key={l.title} id={symbolId(l.title)} viewBox="0 0 24 24">
          <path d={l.path} fill={l.hex} />
        </symbol>
      ))}
    </svg>
  );
}

/** Le logo seul, dimensionné en `size` px. */
export function LogoMark({ name, size = 22 }: { name: string; size?: number }) {
  const logo = findLogo(name);
  if (!logo) return <Braces width={size} height={size} className="text-accent" aria-hidden="true" />;
  if (logo.kind === "svg") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size}>
        <use href={`#${symbolId(logo.title)}`} />
      </svg>
    );
  }
  if (logo.kind === "img") {
    return <Image src={logo.src} alt="" width={size} height={size} className="object-contain" style={{ width: size, height: size }} />;
  }
  const { Icon } = logo;
  return <Icon width={size} height={size} className="text-zinc-700" aria-hidden="true" />;
}

/** Tuile claire arrondie (logos lisibles en mode sombre comme clair). */
export function LogoTile({ name, size = 56, className = "" }: { name: string; size?: number; className?: string }) {
  return (
    <span
      title={name}
      className={`inline-flex shrink-0 items-center justify-center rounded-2xl bg-white shadow-[0_8px_24px_-12px_rgba(0,0,0,0.6)] ring-1 ring-black/5 ${className}`}
      style={{ width: size, height: size }}
    >
      <LogoMark name={name} size={Math.round(size * 0.5)} />
    </span>
  );
}

/** Pastille logo + nom (stacks des projets). */
export function TechChip({ name }: { name: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-lg border border-line bg-canvas/50 py-1.5 pl-1.5 pr-3 text-sm">
      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-white">
        <LogoMark name={name} size={15} />
      </span>
      {name}
    </span>
  );
}
