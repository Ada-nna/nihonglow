export type MilestoneStatus = "completed" | "active" | "upcoming";

export interface BatchMilestone {
  id: string;
  title: string;
  date: string;
  status: MilestoneStatus;
  detail: string;
}

export const BATCH_01_INFO = {
  name: "Batch #01",
  closes: "Jan 10",
  estArrival: "Jan 25",
};

export const BATCH_MILESTONES: BatchMilestone[] = [
  {
    id: "preorder-window",
    title: "Pre-Order Window Open",
    date: "Now - Jan 10",
    status: "active",
    detail:
      "Curated Batch #01 reservations and custom sourcing quote confirmations are open.",
  },
  {
    id: "retail-sourcing",
    title: "Retail Sourcing in Japan",
    date: "Jan 11 - Jan 14",
    status: "upcoming",
    detail:
      "Direct purchase verification from authorized Japanese retailers with batch packing checks.",
  },
  {
    id: "air-dispatch",
    title: "Consolidated Air Dispatch",
    date: "Est. Arrival Jan 25",
    status: "upcoming",
    detail:
      "Consolidated air transit from Japan to our Lagos hub, including customs clearance.",
  },
  {
    id: "local-delivery",
    title: "Nationwide Dispatch in Nigeria",
    date: "Late Jan",
    status: "upcoming",
    detail:
      "Local rider and courier handoff with tracking updates across Lagos and other states.",
  },
];
