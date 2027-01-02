export const STATUS_STYLE = {
  Open: "border-orange-300 bg-orange-50 text-orange-500",
  "In Progress": "border-blue-300 bg-blue-50 text-blue-600",
  Resolved: "border-green-300 bg-green-50 text-green-600",
  Closed: "border-gray-300 bg-gray-100 text-gray-600",
};

export type Status = keyof typeof STATUS_STYLE;

export const STATUSES = Object.keys(STATUS_STYLE) as Status[];