import Image from "next/image";
import { PackageCheck, MessagesSquare } from "lucide-react";

export function ProjectMark({ id }: { id: string }) {
  return (
    <span className={`project-mark project-mark-${id}`} aria-hidden="true">
      {id === "kd-essence" ? (
        <Image src="/brands/kd-essence.png" alt="" width={34} height={34} />
      ) : id === "paladins-hub" ? (
        <PackageCheck size={25} strokeWidth={1.4} />
      ) : (
        <MessagesSquare size={25} strokeWidth={1.4} />
      )}
    </span>
  );
}

const toolIcons: Record<string, string> = {
  "Google Sheets": "googlesheets",
  WhatsApp: "whatsapp",
  Notion: "notion",
  Gmail: "gmail",
  Instagram: "instagram",
  Vercel: "vercel",
  Discord: "discord",
  "Twitter/X": "x",
  "Google Docs": "googledocs",
};
export function ToolMark({ name }: { name: string }) {
  const icon = toolIcons[name];
  return (
    <span className="tool-mark">
      {icon && (
        <Image
          className="tool-logo"
          src={`/brands/${icon}.svg`}
          alt=""
          width={18}
          height={18}
        />
      )}
      <span>{name}</span>
    </span>
  );
}
