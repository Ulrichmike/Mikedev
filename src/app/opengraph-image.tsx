import { ImageResponse } from "next/og";
import { join } from "node:path";
import { readFile } from "node:fs/promises";

import { initialProfile } from "@/data/portfolioData";
import { projectsData } from "@/data/projects";

export const alt = `${initialProfile.name} — ${initialProfile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const portrait = await readFile(join(process.cwd(), "public", initialProfile.avatarUrl), "base64");
const portraitSrc = `data:image/jpeg;base64,${portrait}`;

/** Image de partage de l'accueil (LinkedIn, WhatsApp, X…). */
export default function Image() {
  const p = initialProfile;
  const live = projectsData.filter((x) => x.url).length;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#09090b",
          color: "#f4f4f5",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Halo ambre */}
        <div
          style={{
            position: "absolute",
            top: -260,
            left: 120,
            width: 900,
            height: 600,
            borderRadius: 9999,
            background: "radial-gradient(circle, rgba(255,176,32,0.32) 0%, rgba(255,176,32,0) 70%)",
            display: "flex",
          }}
        />

        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, width: 760 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: 16,
                background: "#ffb020",
                color: "#140d00",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 28,
                fontWeight: 700,
              }}
            >
              MW
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 30, fontWeight: 700 }}>{p.name}</span>
              <span style={{ fontSize: 22, color: "#a1a1aa" }}>{p.title}</span>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 58, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2, display: "flex", flexWrap: "wrap" }}>
              Je construis des produits numériques qui résolvent de&nbsp;
              <span style={{ color: "#ffb020" }}>vrais problèmes.</span>
            </div>
          </div>

          <div style={{ display: "flex", gap: 14, fontSize: 22, color: "#a1a1aa" }}>
            <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ width: 10, height: 10, borderRadius: 9999, background: "#34d399", display: "flex" }} />
              {live} produits en ligne
            </span>
            <span>·</span>
            <span>
              {p.city}, {p.country}
            </span>
          </div>
        </div>

        {/* Portrait */}
        <div style={{ display: "flex", flex: 1, padding: "48px 48px 48px 0" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={portraitSrc}
            alt=""
            width={392}
            height={534}
            style={{ objectFit: "cover", borderRadius: 32, border: "1px solid rgba(255,255,255,0.12)" }}
          />
        </div>
      </div>
    ),
    { ...size },
  );
}
