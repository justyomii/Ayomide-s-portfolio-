const visualContent: Record<
  string,
  { line: string; title: string; sub: string }
> = {
  "kd-essence": {
    line: "CONTENT & BRAND SYSTEMS",
    title: "KD Essence",
    sub: "A presence, built from the beginning.",
  },
  phoenix: {
    line: "COMMUNITY & COMMUNICATION",
    title: "Phoenix",
    sub: "A steady voice. A connected community.",
  },
  "paladins-hub": {
    line: "OPERATIONS & COORDINATION",
    title: "Paladin’s Hub",
    sub: "Every handoff. Every detail.",
  },
};

export function ProjectVisual({ id, title }: { id: string; title: string }) {
  const content = visualContent[id];
  return (
    <div
      className={`project-visual visual-${id}`}
      role="img"
      aria-label={`${title}: visual placeholder. Project imagery pending.`}
    >
      <div className="visual-lines" aria-hidden="true" />
      <span className="visual-eyebrow" aria-hidden="true">
        {content.line}
      </span>
      <div className="visual-center" aria-hidden="true">
        <span className="visual-symbol">
          {id === "kd-essence" ? "✳" : id === "phoenix" ? "↗" : "↔"}
        </span>
        <span className="visual-title">{content.title}</span>
        <span className="visual-sub">{content.sub}</span>
      </div>
      <span className="placeholder-label" aria-hidden="true">
        Visual placeholder · Project imagery pending
      </span>
    </div>
  );
}
