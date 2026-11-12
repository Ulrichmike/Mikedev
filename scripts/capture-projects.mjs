// scripts/capture-projects.mjs
//
// Refait les captures des projets en ligne → public/projects/<dossier>/*.webp
//
//   npm run capture                 tout recapturer
//   npm run capture -- eventage     un seul dossier
//
// Utilise ton Google Chrome installé (pas de navigateur à télécharger).
// Autre emplacement : CHROME_PATH="/chemin/vers/chrome" npm run capture
//
// Après une capture pleine page, reporte la hauteur affichée dans
// `fullVisual.height` du projet (src/data/projects.ts).

import { chromium } from "playwright-core";
import sharp from "sharp";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const OUT = join(process.cwd(), "public", "projects");
const CHROME =
  process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";
const FULL_MAX_HEIGHT = 5200;

/**
 * Pages à capturer. `views` : desktop (1440×900), mobile (390×844),
 * full (pleine page desktop, pour l'effet « la page défile au survol »).
 * Une ancre (#id) fait défiler jusqu'à la section ; "#scroll1" descend d'un écran.
 */
const JOBS = [
  { dir: "eventage", name: "home", url: "https://eventage-tawny.vercel.app/", views: ["desktop", "mobile", "full"] },
  { dir: "eventage", name: "features", url: "https://eventage-tawny.vercel.app/#fonctionnalites", views: ["desktop"] },
  { dir: "eventage", name: "pricing", url: "https://eventage-tawny.vercel.app/#tarifs", views: ["desktop"] },

  { dir: "learning-academy", name: "home", url: "https://www.belearningacademy.com/fr", views: ["desktop", "mobile", "full"] },
  { dir: "learning-academy", name: "subjects", url: "https://www.belearningacademy.com/fr#scroll1", views: ["desktop", "mobile"] },
  { dir: "last", name: "login", url: "https://www.belearningacademy.com/fr/login", views: ["desktop", "mobile"] },

  { dir: "africa-elite-club", name: "home", url: "https://www.africaeliteclub.com/", views: ["desktop", "mobile", "full"] },
  { dir: "africa-elite-club", name: "shop", url: "https://www.africaeliteclub.com/shop", views: ["desktop"] },
  { dir: "africa-elite-club", name: "product", url: "https://www.africaeliteclub.com/product/elite-foret", views: ["desktop", "mobile"] },

  { dir: "motoalert", name: "home", url: "https://road-alert-five.vercel.app/", views: ["desktop", "mobile", "full"] },
  { dir: "motoalert", name: "features", url: "https://road-alert-five.vercel.app/#fonctionnalites", views: ["desktop", "mobile"] },
];

const VIEWPORTS = {
  desktop: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1.5, isMobile: false, outWidth: 1800 },
  mobile: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, outWidth: 780 },
  full: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, isMobile: false, outWidth: 1200 },
};

/** Ferme les bannières cookies les plus courantes. */
async function dismissBanners(page) {
  for (const label of ["Refuser", "Tout refuser", "Accepter", "Tout accepter"]) {
    const btn = page.getByRole("button", { name: label, exact: true });
    if (await btn.count()) {
      await btn.first().click({ timeout: 2000 }).catch(() => {});
      await page.waitForTimeout(600);
      return;
    }
  }
}

async function capture(browser, job, view) {
  const cfg = VIEWPORTS[view];
  const ctx = await browser.newContext({ ...cfg, locale: "fr-FR" });
  const page = await ctx.newPage();
  try {
    await page.goto(job.url, { waitUntil: "networkidle", timeout: 60000 });
    await page.waitForTimeout(2500);
    await dismissBanners(page);

    if (view === "full") {
      // Défilement progressif : charge les images paresseuses et déclenche les animations
      const h = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < Math.min(h, FULL_MAX_HEIGHT); y += 400) {
        await page.evaluate((v) => window.scrollTo(0, v), y);
        await page.waitForTimeout(250);
      }
      await page.evaluate(() => window.scrollTo(0, 0));
    } else if (job.url.endsWith("#scroll1")) {
      await page.evaluate(() => window.scrollTo(0, window.innerHeight));
    } else if (job.url.includes("#")) {
      const id = job.url.split("#")[1];
      await page.evaluate((v) => document.getElementById(v)?.scrollIntoView(), id);
    }
    await page.waitForTimeout(1500);

    const buf = await page.screenshot({ fullPage: view === "full" });
    let img = sharp(buf);
    if (view === "full") {
      const meta = await img.metadata();
      img = img.extract({ left: 0, top: 0, width: meta.width, height: Math.min(meta.height, FULL_MAX_HEIGHT) });
    }
    mkdirSync(join(OUT, job.dir), { recursive: true });
    const file = join(OUT, job.dir, `${view === "full" ? "full" : job.name}-${view === "full" ? "desktop" : view}.webp`);
    const info = await img.resize({ width: cfg.outWidth }).webp({ quality: view === "full" ? 74 : 82 }).toFile(file);
    console.log(`✓ ${job.dir}/${file.split(/[\\/]/).pop()}  ${info.width}×${info.height}`);
  } catch (e) {
    console.log(`✗ ${job.dir} ${job.name} (${view}) — ${e.message.split("\n")[0]}`);
  } finally {
    await ctx.close();
  }
}

const only = process.argv[2];
const browser = await chromium.launch({ executablePath: CHROME, headless: true });
for (const job of JOBS.filter((j) => !only || j.dir === only)) {
  for (const view of job.views) await capture(browser, job, view);
}
await browser.close();
