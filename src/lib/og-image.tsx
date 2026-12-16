import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/lib/content";
import { selectedProjects } from "@/lib/portfolio-work";

export const ogImageSize = { width: 1200, height: 630 };
export const ogImageAlt = `${site.name} — virtual assistant. Selected work: Paladin's Hub, KD Essence and Phoenix.`;

export async function buildOgImage() {
  const [portrait, serif, regular, bold] = await Promise.all([
    readFile(join(process.cwd(), "public/images/ayomide-social.jpg")),
    readFile(join(process.cwd(), "src/app/fonts/InstrumentSerif-Regular.woff")),
    readFile(join(process.cwd(), "src/app/fonts/PlusJakartaSans-Regular.woff")),
    readFile(join(process.cwd(), "src/app/fonts/PlusJakartaSans-Bold.woff")),
  ]);

  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", padding: "42px 48px", background: "#f8f5ef", color: "#292722", fontFamily: "Jakarta" }}>
      <div style={{ display: "flex", flexDirection: "column", width: 300, paddingRight: 36, borderRight: "1px solid #d8d1c7" }}>
        <div style={{ display: "flex", width: 172, height: 188, padding: 8, background: "#fffdf9", transform: "rotate(-3deg)", boxShadow: "3px 5px 0 #e3dbce", marginBottom: 22 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`data:image/jpeg;base64,${portrait.toString("base64")}`} width={156} height={172} alt="" style={{ objectFit: "cover", objectPosition: "50% 35%" }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontFamily: "Instrument", fontSize: 43, lineHeight: 1.03 }}>
          <span>Ephrathah Adeyi</span><span>Ayomide</span>
        </div>
        <div style={{ display: "flex", marginTop: 16, fontSize: 20, lineHeight: 1.5 }}>Virtual assistant for founders & small teams</div>
        <div style={{ display: "flex", marginTop: 20, color: "#746d64", fontSize: 15 }}>Nigeria · WAT (UTC+1)</div>
        <div style={{ display: "flex", marginTop: 22, color: "#702f3a", fontSize: 18, fontWeight: 700 }}>Download CV ↓</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", flex: 1, paddingLeft: 42 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 23 }}>
          <span style={{ fontFamily: "Instrument", fontSize: 46 }}>Selected work</span>
          <span style={{ color: "#746d64", fontSize: 14 }}>01 — 03</span>
        </div>
        {selectedProjects.map((project, index) => (
          <div key={project.id} style={{ display: "flex", padding: "22px 0", borderTop: "1px solid #d8d1c7" }}>
            <span style={{ width: 34, paddingTop: 6, fontSize: 14, color: "#746d64" }}>0{index + 1}</span>
            <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
              <span style={{ fontSize: 28, fontWeight: 700 }}>{project.title}</span>
              <span style={{ fontSize: 16, color: "#702f3a", marginTop: 7 }}>{project.role}</span>
              <span style={{ fontSize: 16, lineHeight: 1.5, color: "#655f58", marginTop: 8 }}>{project.indexOutcome}</span>
            </div>
            <span style={{ fontSize: 25, color: "#702f3a", paddingLeft: 16 }}>↗</span>
          </div>
        ))}
        <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #d8d1c7", paddingTop: 18, marginTop: "auto", fontSize: 16 }}>
          <span style={{ color: "#702f3a", fontWeight: 700 }}>ayoadeyi.xyz</span>
          <span style={{ color: "#746d64" }}>A little order. A lot more room.</span>
        </div>
      </div>
    </div>,
    {
      ...ogImageSize,
      fonts: [
        { name: "Instrument", data: serif, weight: 400, style: "normal" },
        { name: "Jakarta", data: regular, weight: 400, style: "normal" },
        { name: "Jakarta", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}
