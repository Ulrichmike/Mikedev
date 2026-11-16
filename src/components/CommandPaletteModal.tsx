"use client";

import { useState, useEffect, useRef } from "react";
import {
  Search,
  Layers,
  ArrowRight,
  Copy,
  Check,
  Moon,
  Sun,
  Volume2,
  VolumeX,
  Terminal,
  Calendar,
  FileText,
  Sparkles,
  Command as CommandIcon,
  X,
  Briefcase,
  Code2,
  Compass,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useRouter } from "next/navigation";
import { scrollToId } from "@/lib/smooth-scroll";

import { GithubIcon, LinkedinIcon } from "@/components/icons/BrandIcons";
import { useTheme } from "@/context/ThemeContext";
import { projectsData } from "@/data/projects";
import type { UserProfile, Project } from "@/types";

interface CommandPaletteModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: UserProfile;
  onOpenBooking: () => void;
  onOpenTerminal: () => void;
  onOpenResume: () => void;
}

interface CommandItem {
  id: string;
  category:
    | "Navigation"
    | "Projets"
    | "Actions & Profil"
    | "Thème & Audio";
  title: string;
  subtitle?: string;
  icon: React.ComponentType<{ className?: string }>;
  action: () => void;
  badge?: string;
}

export function CommandPaletteModal({
  isOpen,
  onClose,
  profile,
  onOpenBooking,
  onOpenTerminal,
  onOpenResume,
}: CommandPaletteModalProps) {
  const {
    theme,
    toggleTheme,
    soundEnabled,
    toggleSound,
    playSound,
  } = useTheme();

  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Réinitialise la recherche à chaque ouverture (ajustement pendant le rendu)
  const [wasOpen, setWasOpen] = useState(isOpen);
  if (isOpen !== wasOpen) {
    setWasOpen(isOpen);
    if (isOpen) {
      setQuery("");
      setSelectedIndex(0);
    }
  }

  // Focus du champ à l'ouverture
  useEffect(() => {
    if (!isOpen) return;
    const t = setTimeout(() => inputRef.current?.focus(), 80);
    return () => clearTimeout(t);
  }, [isOpen]);

  const handleCopyEmail = async () => {
    playSound("click");
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
        onClose();
      }, 1200);
    } catch {
      // Le presse-papier peut échouer en contexte non sécurisé
    }
  };

  const scrollTo = (id: string) => {
    onClose();
    setTimeout(() => {
      if (!scrollToId(id)) router.push(`/#${id}`);
    }, 100);
  };

  /* ============================================================
   * CATALOGUE DE COMMANDES
   * ============================================================ */
  const allCommands: CommandItem[] = [
    // ---------- Navigation ----------
    {
      id: "nav-top",
      category: "Navigation",
      title: "Accueil",
      subtitle: `${profile.name} — ${profile.title}`,
      icon: Sparkles,
      action: () => scrollTo("top"),
    },
    {
      id: "nav-services",
      category: "Navigation",
      title: "Ce que je construis",
      subtitle: "SaaS, applications web, e-commerce, backend…",
      icon: Code2,
      action: () => scrollTo("services"),
    },
    {
      id: "nav-projets",
      category: "Navigation",
      title: "Projets sélectionnés",
      subtitle: `${projectsData.length} produits, ${projectsData.length} facettes`,
      icon: Layers,
      action: () => scrollTo("projets"),
      badge: "Section",
    },
    {
      id: "nav-configurateur",
      category: "Navigation",
      title: "Composer mon projet",
      subtitle: "Choisissez vos besoins, voyez ce qui existe déjà",
      icon: Compass,
      action: () => scrollTo("configurateur"),
    },
    {
      id: "nav-about",
      category: "Navigation",
      title: "À propos & parcours",
      subtitle: "Philosophie, différences et parcours",
      icon: Briefcase,
      action: () => scrollTo("a-propos"),
    },
    {
      id: "nav-contact",
      category: "Navigation",
      title: "Discuter d'un projet",
      subtitle: "Réserver une visio ou envoyer un brief",
      icon: Calendar,
      action: () => {
        onClose();
        onOpenBooking();
      },
      badge: "Direct",
    },

    // ---------- Projets ----------
    ...projectsData.map(
      (project: Project): CommandItem => ({
        id: `proj-${project.slug}`,
        category: "Projets",
        title: `${project.index} · ${project.name}`,
        subtitle: project.positioning,
        icon: ArrowRight,
        action: () => {
          onClose();
          router.push(`/projets/${project.slug}`);
        },
        badge: "Étude de cas",
      }),
    ),

    // ---------- Actions & Profil ----------
    {
      id: "act-resume",
      category: "Actions & Profil",
      title: "Consulter & Télécharger le CV (PDF)",
      subtitle: "Dossier de compétences complet format A4 prêt à imprimer",
      icon: FileText,
      action: () => {
        onClose();
        onOpenResume();
      },
      badge: "CV PDF",
    },
    {
      id: "act-copy-email",
      category: "Actions & Profil",
      title: copied
        ? "Adresse e-mail copiée !"
        : `Copier l'adresse email : ${profile.email}`,
      subtitle: "Presse-papier immédiat sans ouvrir de client mail",
      icon: copied ? Check : Copy,
      action: handleCopyEmail,
      badge: copied ? "Copié" : "Presse-papier",
    },
    {
      id: "act-terminal",
      category: "Actions & Profil",
      title: "Lancer le Terminal Interactif (CLI)",
      subtitle:
        "Ligne de commande interactive avec commandes help, bio, skills",
      icon: Terminal,
      action: () => {
        onClose();
        onOpenTerminal();
      },
      badge: "CLI",
    },
    {
      id: "act-github",
      category: "Actions & Profil",
      title: "Ouvrir le profil GitHub",
      subtitle: profile.github,
      icon: GithubIcon,
      action: () => {
        onClose();
        window.open(profile.github, "_blank", "noopener,noreferrer");
      },
    },
    {
      id: "act-linkedin",
      category: "Actions & Profil",
      title: "Ouvrir le profil LinkedIn",
      subtitle: profile.linkedin,
      icon: LinkedinIcon,
      action: () => {
        onClose();
        window.open(profile.linkedin, "_blank", "noopener,noreferrer");
      },
    },

    // ---------- Thème & Audio ----------
    {
      id: "theme-toggle",
      category: "Thème & Audio",
      title:
        theme === "dark"
          ? "Passer en Mode Jour (Light)"
          : "Passer en Mode Nuit (Dark)",
      subtitle: "Changement instantané de luminosité",
      icon: theme === "dark" ? Sun : Moon,
      action: () => {
        playSound("switch");
        toggleTheme();
      },
      badge: theme === "dark" ? "Actif: Sombre" : "Actif: Clair",
    },
    {
      id: "sound-toggle",
      category: "Thème & Audio",
      title: soundEnabled
        ? "Couper les Effets Sonores (Mute)"
        : "Activer les Effets Sonores (Unmute)",
      subtitle: "Web Audio API clics et sons de confirmation",
      icon: soundEnabled ? VolumeX : Volume2,
      action: () => {
        toggleSound();
        if (!soundEnabled) {
          playSound("success");
        }
      },
      badge: soundEnabled ? "Sons ON" : "Sons OFF",
    },
  ];

  /* ============================================================
   * FILTRAGE
   * ============================================================ */
  const filteredCommands = allCommands.filter((cmd) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      cmd.title.toLowerCase().includes(q) ||
      cmd.category.toLowerCase().includes(q) ||
      (cmd.subtitle && cmd.subtitle.toLowerCase().includes(q))
    );
  });

  /* ============================================================
   * NAVIGATION CLAVIER
   * ============================================================ */
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const len = filteredCommands.length;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (len === 0) return;
        setSelectedIndex((prev) => (prev + 1) % len);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (len === 0) return;
        setSelectedIndex((prev) => (prev - 1 + len) % len);
      } else if (e.key === "Enter") {
        e.preventDefault();
        const cmd = filteredCommands[selectedIndex];
        if (cmd) {
          playSound("click");
          cmd.action();
        }
      } else if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, selectedIndex, filteredCommands, onClose, playSound]);

  /* ============================================================
   * RENDU
   * ============================================================ */
  return (
    <AnimatePresence>
      {isOpen && (
        <div
          data-lenis-prevent
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center p-3 sm:p-6 pt-16 sm:pt-24 bg-black/75 backdrop-blur-md overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Palette de commandes"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -15 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-line bg-surface shadow-2xl shadow-black/40 flex flex-col max-h-[80vh]"
          >
            {/* Barre de recherche */}
            <div className="flex items-center gap-3 border-b border-line px-5 py-4">
              <Search className="h-5 w-5 text-muted" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder="Tapez une commande, un projet, une technologie..."
                className="flex-1 bg-transparent text-sm sm:text-base font-medium text-ink placeholder:text-muted outline-none focus-visible:outline-none"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setSelectedIndex(0);
                  }}
                  aria-label="Effacer la recherche"
                  className="rounded-full p-1 text-muted hover:text-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              ) : (
                <span className="hidden sm:inline-flex items-center gap-1 rounded-md border border-line bg-surface-2 px-2 py-0.5 text-[10px] font-mono text-muted">
                  <CommandIcon className="h-3 w-3" />
                  <span>K</span>
                </span>
              )}
            </div>

            {/* Liste des résultats */}
            <div
              ref={listRef}
              className="overflow-y-auto p-2.5 sm:p-3 space-y-1"
            >
              {filteredCommands.length === 0 ? (
                <div className="py-12 text-center text-sm text-muted">
                  <p>Aucun résultat correspondant à « {query} »</p>
                  <p className="mt-1 text-xs text-muted">
                    Essayez : Next.js, CV, RDV, Terminal, Thème...
                  </p>
                </div>
              ) : (
                filteredCommands.map((cmd, index) => {
                  const Icon = cmd.icon;
                  const isSelected = index === selectedIndex;
                  return (
                    <div
                      key={cmd.id}
                      onClick={() => {
                        playSound("click");
                        cmd.action();
                      }}
                      onMouseEnter={() => setSelectedIndex(index)}
                      role="button"
                      tabIndex={-1}
                      className={`group flex items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5 text-left cursor-pointer transition-all ${
                        isSelected
                          ? "bg-surface-2 text-ink"
                          : "text-muted hover:bg-surface-2/60 hover:text-ink"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                            isSelected
                              ? "border-accent/40 bg-accent/10 text-accent"
                              : "border-line bg-canvas/60 text-muted"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </div>

                        <div className="min-w-0 truncate">
                          <div className="text-xs sm:text-sm font-semibold truncate flex items-center gap-2">
                            <span>{cmd.title}</span>
                          </div>
                          {cmd.subtitle && (
                            <div className="text-[11px] text-muted truncate">
                              {cmd.subtitle}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {cmd.badge && (
                          <span className="hidden sm:inline-block rounded-md border border-line bg-surface-2 px-2 py-0.5 text-[10px] font-mono text-muted">
                            {cmd.badge}
                          </span>
                        )}
                        {isSelected && (
                          <span className="text-xs text-accent font-mono flex items-center gap-0.5">
                            <span className="hidden sm:inline">Exécuter</span>
                            <ArrowRight className="h-3 w-3" />
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Pied : raccourcis clavier */}
            <div className="border-t border-line bg-canvas/40 px-4 py-2.5 flex items-center justify-between text-[11px] font-mono text-muted">
              <div className="flex items-center gap-3">
                <span>↑↓ Navigation</span>
                <span>↵ Choisir</span>
                <span>ESC Quitter</span>
              </div>
              <span className="text-muted">
                {filteredCommands.length} action
                {filteredCommands.length > 1 ? "s" : ""} disponible
                {filteredCommands.length > 1 ? "s" : ""}
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
