export const STATUSES = ["Open", "In Progress", "Resolved", "Closed"] as const;
export type Status = (typeof STATUSES)[number];

export const STATUS_STYLE: Record<Status, string> = {
  Open: "border-orange-400 bg-orange-50 text-orange-500",
  "In Progress": "border-blue-400 bg-blue-50 text-blue-500",
  Resolved: "border-green-500 bg-green-50 text-green-600",
  Closed: "border-gray-500 bg-gray-200 text-gray-600",
};

// sample data: replace with your API
export const TICKETS: { id: string; subject: string; status: Status; created: string; updated: string }[] = [
  { id: "TKT-000123", subject: "Issue with return report", status: "Open", created: "May 20, 2025", updated: "May 22, 2025" },
  { id: "TKT-000122", subject: "Return not processed", status: "In Progress", created: "May 18, 2025", updated: "May 21, 2025" },
  { id: "TKT-000121", subject: "Export data question", status: "Resolved", created: "May 15, 2025", updated: "May 20, 2025" },
  { id: "TKT-000120", subject: "Integration setup help", status: "Closed", created: "May 10, 2025", updated: "May 19, 2025" },
  { id: "TKT-000119", subject: "Login", status: "Resolved", created: "May 8, 2025", updated: "May 18, 2025" },
];