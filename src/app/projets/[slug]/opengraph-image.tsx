import { ImageResponse } from "next/og";
import { join } from "node:path";
import sharp from "sharp";

import { initialProfile } from "@/data/portfolioData";
import { getProject, SECTOR_LABELS } from "@/data/projects";

export const alt = "Étude de cas — Mike Weda";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Satori ne lit pas le WebP : on convertit la capture en JPEG. */
async function screenshotSrc(publicPath: string) {
  const buf = await sharp(join(process.cwd(), "public", publicPath))
    .resize({ width: 1000 })
    .jpeg({ quality: 80 })
    .toBuffer();
  return `data:image/jpeg;base64,${buf.toString("base64")}`;
}

/** Image de partage d'une étude de cas : la vraie capture + le nom du projet. */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return new Response("Not found", { status: 404 });

  const shot = project.heroVisual ? await screenshotSrc(project.heroVisual) : null;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#09090b",
          color: "#f4f4f5",
          fontFamily: "sans-serif",
          padding: "56px 64px 0",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -200,
            right: -100,
            width: 800,
            height: 600,
            borderRadius: 9999,
            background: `radial-gradient(circle, ${project.color}66 0%, ${project.color}00 70%)`,
            display: "flex",
          }}
        />

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", gap: 12, fontSize: 20, color: "#a1a1aa" }}>
              <span>Étude de cas {project.index}</span>
              <span>·</span>
              <span>{SECTOR_LABELS[project.sector]}</span>
              {project.url && <span style={{ color: "#34d399" }}>· En ligne</span>}
            </div>
            <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -3, marginTop: 8 }}>{project.name}</div>
            <div style={{ fontSize: 28, color: "#ffc65c", marginTop: 4 }}>{project.positioning}</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", fontSize: 20, color: "#a1a1aa" }}>
            <span style={{ color: "#f4f4f5", fontWeight: 700, fontSize: 24 }}>{initialProfile.name}</span>
            <span>{initialProfile.title}</span>
          </div>
        </div>

        {shot ? (
          <div
            style={{
              display: "flex",
              marginTop: 36,
              borderRadius: "20px 20px 0 0",
              border: "1px solid rgba(255,255,255,0.12)",
              borderBottom: "none",
              overflow: "hidden",
              height: 330,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={shot} alt="" width={1072} height={670} style={{ objectFit: "cover", objectPosition: "top" }} />
          </div>
        ) : (
          <div
            style={{
              display: "flex",
              marginTop: 36,
              flex: 1,
              borderRadius: "20px 20px 0 0",
              background: project.color,
            }}
          />
        )}
      </div>
    ),
    { ...size },
  );
}
