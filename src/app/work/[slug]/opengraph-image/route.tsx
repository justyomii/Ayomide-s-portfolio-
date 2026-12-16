import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { site } from "@/lib/content";
import { selectedProjects } from "@/lib/portfolio-work";

const size = { width: 1200, height: 630 };
export const dynamic = "force-static";
export function generateStaticParams() {
  return selectedProjects.map((item) => ({ slug: item.id }));
}

export async function GET(
  _request: Request,
  {
    params,
  }: {
    params: Promise<{ slug: string }>;
  },
) {
  const { slug } = await params;
  const project = selectedProjects.find((item) => item.id === slug);
  if (!project) notFound();
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: 72,
        background: "#f8f5ef",
        color: "#292722",
        borderLeft: "18px solid #702f3a",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 21,
          color: "#702f3a",
        }}
      >
        <span>SELECTED WORK / CASE STUDY</span>
        <span>ayoadeyi.xyz</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        <span style={{ fontSize: 92, letterSpacing: "-4px" }}>
          {project.title}
        </span>
        <span style={{ fontSize: 28, color: "#655f58" }}>
          {project.role} · {project.tags.join(" · ")}
        </span>
      </div>
      <div
        style={{
          display: "flex",
          borderTop: "1px solid #cec6bb",
          paddingTop: 25,
          fontSize: 23,
        }}
      >
        {site.name}
      </div>
    </div>,
    size,
  );
}
