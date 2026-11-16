import { SiteShell } from "@/components/SiteShell";
import { Hero } from "@/components/Hero";
import { TechStrip } from "@/components/TechStrip";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ProjectBuilder } from "@/components/ProjectBuilder";
import { ServicesSection } from "@/components/ServicesSection";
import { AboutSection } from "@/components/AboutSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { BookingContactSection } from "@/components/BookingContactSection";
import { initialProfile } from "@/data/portfolioData";
import { BRAND } from "@/lib/brand";

/*
 * Récit de la page, court et orienté client :
 * qui je suis (Hero) → la preuve (Projets) → votre projet (Configurateur)
 * → ce que je fais (Services) → qui (À propos) → on démarre (Contact).
 */
export default function HomePage() {
  const p = initialProfile;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: p.name,
    alternateName: BRAND.full,
    jobTitle: p.title,
    description: p.tagline,
    email: `mailto:${p.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: p.city,
      addressCountry: "CM",
    },
    sameAs: [p.github, p.linkedin, p.twitter].filter(Boolean),
  };

  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero profile={p} />
      <TechStrip />
      <ProjectsSection />
      <ProjectBuilder />
      <ServicesSection />
      <AboutSection />
      <TestimonialsSection />
      <BookingContactSection profile={p} />
    </SiteShell>
  );
}
