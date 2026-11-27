// src/app/api/booking/route.ts — formulaire de contact du portfolio
import { NextResponse } from "next/server";
import { Resend } from "resend";

import { initialProfile } from "@/data/portfolioData";
import { PROJECT_TYPES } from "@/lib/events";

// Configurable sans toucher au code (voir .env.example)
const TO_EMAIL = process.env.CONTACT_TO_EMAIL ?? initialProfile.email;
// Doit appartenir à un domaine vérifié sur Resend
const FROM_EMAIL = process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const clean = (v: unknown, max = 2000) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

/* ------------------------------------------------------------
 * Limite d'envois par IP (en mémoire, par instance serveur) :
 * suffisant contre les envois en rafale, en plus du honeypot.
 * ------------------------------------------------------------ */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // garde-fou mémoire
  return recent.length > MAX_PER_WINDOW;
}

export async function POST(req: Request) {
  const contentType = req.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return NextResponse.json({ error: "Content-Type invalide" }, { status: 415 });
  }

  const contentLength = Number(req.headers.get("content-length") ?? 0);
  if (contentLength > 16_000) {
    return NextResponse.json({ error: "Requête trop volumineuse" }, { status: 413 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Trop de messages envoyés. Réessayez dans quelques minutes." },
      { status: 429 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Requête invalide" }, { status: 400 });
  }

  // Honeypot anti-spam : champ invisible rempli uniquement par les robots
  if (clean(body.website)) {
    return NextResponse.json({ success: true });
  }

  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const message = clean(body.message, 5000);
  const projectType = (PROJECT_TYPES as readonly string[]).includes(clean(body.projectType, 40))
    ? clean(body.projectType, 40)
    : "Non précisé";

  if (!name || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Nom ou email invalide" }, { status: 400 });
  }
  if (!message) {
    return NextResponse.json({ error: "Message vide" }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[api/booking] RESEND_API_KEY manquante");
    return NextResponse.json({ error: "Service d'envoi non configuré" }, { status: 503 });
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: TO_EMAIL,
      replyTo: email,
      subject: `Nouveau projet — ${name} (${projectType})`,
      text: [`Nom / entreprise : ${name}`, `Email : ${email}`, `Type de projet : ${projectType}`, "", message].join("\n"),
    });
    if (error) throw error;
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[api/booking] Erreur envoi email:", err);
    return NextResponse.json({ error: "Échec de l'envoi" }, { status: 500 });
  }
}
