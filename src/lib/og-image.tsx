import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/lib/content";

export const ogImageSize = { width: 1200, height: 630 };
export const ogImageAlt = `${site.name} | ${site.title}`;

export async function buildOgImage() {
  const profileBuffer = await readFile(
    join(process.cwd(), "public/images/ayomide-social.jpg"),
  );
  const profileSrc = `data:image/jpeg;base64,${profileBuffer.toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: "#f8f5ef",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 6,
          height: "100%",
          background: "#702f3a",
        }}
      />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px 80px",
          width: "62%",
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: 22,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "#702f3a",
          }}
        >
          {site.tagline}
        </p>
        <h1
          style={{
            margin: "20px 0 0",
            fontSize: 64,
            lineHeight: 1.05,
            color: "#292722",
            fontFamily: "Georgia, serif",
            fontWeight: 400,
          }}
        >
          {site.name}
        </h1>
        <p
          style={{
            margin: "24px 0 0",
            fontSize: 30,
            lineHeight: 1.35,
            color: "#655f58",
          }}
        >
          {site.title} · {site.subtitle}
        </p>
        <p
          style={{
            margin: "36px 0 0",
            fontSize: 22,
            color: "#655f58",
          }}
        >
          ayoadeyi.xyz
        </p>
      </div>

      <div
        style={{
          position: "relative",
          width: "38%",
          height: "100%",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(90deg, #f8f5ef 0%, rgba(248,245,239,0.2) 40%, rgba(248,245,239,0) 70%)",
          }}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={profileSrc}
          alt=""
          style={{
            height: "108%",
            objectFit: "cover",
            objectPosition: "center top",
          }}
        />
      </div>
    </div>,
    { ...ogImageSize },
  );
}
