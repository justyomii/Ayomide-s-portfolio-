import Image from "next/image";
import {
  ArrowRight,
  ClipboardList,
  PackageCheck,
  MessageCircle,
  ShieldCheck,
  NotebookPen,
  Megaphone,
} from "lucide-react";

export function ProjectVisual({ id }: { id: string }) {
  if (id === "kd-essence")
    return (
      <figure className="project-visual project-visual-photo">
        <a
          href="https://kdessence.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit the public KD Essence website"
        >
          <div className="project-browser-bar">
            <span aria-hidden="true">● ● ●</span>
            <span>kdessence.vercel.app</span>
            <span aria-hidden="true">↗</span>
          </div>
          <Image
            src="/work/kd-essence-site.jpg"
            alt="KD Essence’s public fragrance website, showing its monogram and editorial campaign image"
            width={1440}
            height={1000}
            sizes="(max-width: 1023px) 90vw, 940px"
          />
        </a>
        <figcaption>
          Public brand website · Shown for context. Ayomide’s role covered
          content and launch coordination.
        </figcaption>
      </figure>
    );
  const delivery = id === "paladins-hub";
  const steps = delivery
    ? [
        {
          Icon: ClipboardList,
          title: "Order received",
          detail: "Capture the request",
        },
        {
          Icon: PackageCheck,
          title: "Vendor coordinated",
          detail: "Keep status visible",
        },
        {
          Icon: MessageCircle,
          title: "Customer updated",
          detail: "Close the handoff",
        },
      ]
    : [
        {
          Icon: ShieldCheck,
          title: "Moderate",
          detail: "Apply clear standards",
        },
        {
          Icon: NotebookPen,
          title: "Document",
          detail: "Keep a shared record",
        },
        { Icon: Megaphone, title: "Communicate", detail: "Coordinate updates" },
      ];
  return (
    <figure
      className={`project-visual project-visual-diagram ${delivery ? "visual-delivery" : "visual-community"}`}
    >
      <div className="visual-caption-top">
        <span>
          {delivery ? "A connected handoff" : "A steady community rhythm"}
        </span>
        <span>Workflow overview</span>
      </div>
      <div className="workflow-illustration">
        {steps.map(({ Icon, title, detail }, i) => (
          <div className="workflow-step" key={title}>
            <span className="workflow-step-icon">
              <Icon size={30} strokeWidth={1.3} aria-hidden="true" />
            </span>
            <strong>{title}</strong>
            <span>{detail}</span>
            {i < 2 && (
              <ArrowRight
                className="workflow-connector"
                size={22}
                strokeWidth={1.2}
                aria-hidden="true"
              />
            )}
          </div>
        ))}
      </div>
      <figcaption>
        Illustration of the described workflow · Not a client artifact.
      </figcaption>
    </figure>
  );
}
