"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useSyncExternalStore,
} from "react";

export type Theme = "dark" | "light";
type SoundType = "click" | "success" | "tab" | "switch";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
  soundEnabled: boolean;
  toggleSound: () => void;
  playSound: (type?: SoundType) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const THEME_KEY = "mw_theme_mode";
const SOUND_KEY = "mw_sound_enabled";

/* ------------------------------------------------------------
 * Thème : la classe posée sur <html> (par le script d'init du
 * layout, avant hydratation) est la seule source de vérité.
 * ------------------------------------------------------------ */
function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}
const getTheme = (): Theme =>
  document.documentElement.classList.contains("light") ? "light" : "dark";
const getServerTheme = (): Theme => "dark";

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.classList.toggle("light", theme === "light");
  root.setAttribute("data-theme", theme);
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    /* stockage indisponible */
  }
}

/* ------------------------------------------------------------
 * Sons : désactivés par défaut, préférence en localStorage.
 * ------------------------------------------------------------ */
const soundListeners = new Set<() => void>();
function subscribeSound(onChange: () => void) {
  soundListeners.add(onChange);
  return () => soundListeners.delete(onChange);
}
function getSound() {
  try {
    return localStorage.getItem(SOUND_KEY) === "true";
  } catch {
    return false;
  }
}
const getServerSound = () => false;
function setSound(enabled: boolean) {
  try {
    localStorage.setItem(SOUND_KEY, String(enabled));
  } catch {
    /* stockage indisponible */
  }
  soundListeners.forEach((l) => l());
}

/* ============================================================
 * PROVIDER
 * ============================================================ */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(subscribeTheme, getTheme, getServerTheme);
  const soundEnabled = useSyncExternalStore(subscribeSound, getSound, getServerSound);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const setTheme = useCallback((t: Theme) => applyTheme(t), []);
  const toggleTheme = useCallback(() => applyTheme(getTheme() === "dark" ? "light" : "dark"), []);
  const toggleSound = useCallback(() => setSound(!getSound()), []);

  const playSound = useCallback(
    (type: SoundType = "click") => {
      if (!soundEnabled || typeof window === "undefined") return;
      const AudioCtor =
        window.AudioContext ||
        (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtor) return;

      try {
        audioCtxRef.current ??= new AudioCtor();
        const ctx = audioCtxRef.current;
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);

        const presets: Record<SoundType, { wave: OscillatorType; from: number; to: number; vol: number; dur: number }> = {
          click: { wave: "sine", from: 600, to: 300, vol: 0.04, dur: 0.04 },
          tab: { wave: "triangle", from: 450, to: 580, vol: 0.03, dur: 0.06 },
          switch: { wave: "sine", from: 350, to: 750, vol: 0.04, dur: 0.08 },
          success: { wave: "sine", from: 523.25, to: 783.99, vol: 0.05, dur: 0.28 },
        };
        const p = presets[type];
        osc.type = p.wave;
        osc.frequency.setValueAtTime(p.from, now);
        osc.frequency.exponentialRampToValueAtTime(p.to, now + p.dur);
        gain.gain.setValueAtTime(p.vol, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + p.dur);
        osc.start(now);
        osc.stop(now + p.dur);
      } catch {
        /* politique d'autoplay ou contexte bloqué */
      }
    },
    [soundEnabled],
  );

  const value = useMemo<ThemeContextType>(
    () => ({ theme, toggleTheme, setTheme, soundEnabled, toggleSound, playSound }),
    [theme, toggleTheme, setTheme, soundEnabled, toggleSound, playSound],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

/* ============================================================
 * HOOK
 * ============================================================ */
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within a ThemeProvider");
  return context;
};
