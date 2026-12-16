import { work } from "@/lib/content";

// Project scope comes from Ayomide's supplied portfolio content. No client
// artifacts, measured outcome data, or project dates have been supplied.
const notes = {
  "paladins-hub": {
    role: "Operations coordination",
    indexOutcome: "Kept student, vendor, and customer handoffs in sync.",
    summary:
      "Keeping student, vendor and customer handoffs connected in a delivery marketplace.",
    owned:
      "Order coordination, a live status tracker, customer follow-ups and daily scheduling.",
    changed:
      "A shared view of order status, with operational notes to support the next handoff.",
    deliverables: [
      "Order status tracking",
      "Customer and vendor follow-ups",
      "Operational handover notes",
    ],
  },
  "kd-essence": {
    role: "Launch coordination",
    indexOutcome:
      "Built a weekly content calendar and coordinated launch assets.",
    summary:
      "Organising a content calendar and coordinating launch assets for a skincare and perfume brand.",
    owned:
      "Content planning, a weekly posting calendar, launch coordination and reply templates.",
    changed:
      "A repeatable posting rhythm and coordinated content across Instagram, WhatsApp and the website.",
    deliverables: [
      "Weekly content calendar",
      "Launch asset coordination",
      "Brand voice and reply templates",
    ],
  },
  phoenix: {
    role: "Community operations",
    indexOutcome: "Maintained moderation standards and documented decisions.",
    summary:
      "Moderating discussions, coordinating updates and documenting community decisions across Discord and X.",
    owned:
      "Community communication, moderation, social updates and a shared incident log.",
    changed:
      "Documented moderation standards and a shared record of community updates and incidents.",
    deliverables: [
      "Moderation standards",
      "Community updates",
      "Decision and incident log",
    ],
  },
};

export const selectedProjects = (
  ["paladins-hub", "kd-essence", "phoenix"] as const
).map((id) => {
  const project = work.items.find((item) => item.id === id)!;
  return { ...project, ...notes[id], dates: "Not published" };
});

export const experience = [
  {
    company: "Gloam",
    role: "Community Operations Manager",
    period: "Oct–Dec 2026",
    detail: "Contract · Nigeria · Previous role",
  },
  ...selectedProjects.map((project) => ({
    company: project.title,
    role: project.role,
    period: "Project engagement",
    detail: project.owned,
  })),
];
