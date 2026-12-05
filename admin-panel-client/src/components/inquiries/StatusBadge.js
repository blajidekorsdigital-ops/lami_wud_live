import React from "react";

export const STATUS_LIST = [
  { value: "New Inquiry", label: "New Inquiry", cls: "bg-brand/10 text-brand" },
  { value: "Contacted", label: "Contacted", cls: "bg-blue-50 text-blue-600" },
  { value: "In_Progress", label: "In Progress", cls: "bg-purple-50 text-purple-600" },
  { value: "Converted", label: "Converted", cls: "bg-green-50 text-green-600" },
  { value: "Closed", label: "Closed", cls: "bg-gray-100 text-gray-600" },
];

export default function StatusBadge({ status }) {
  const s = STATUS_LIST.find((x) => x.value === status) || {
    label: status || "Unknown",
    cls: "bg-gray-100 text-gray-600",
  };
  return (
    <span
      className={`inline-block whitespace-nowrap rounded-full px-3 py-1 text-[10px] font-medium sm:px-4 sm:py-1.5 sm:text-[11px] ${s.cls}`}
    >
      {s.label}
    </span>
  );
}