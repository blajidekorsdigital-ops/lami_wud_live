import React from "react";
import { FileText, Mail, Phone, CheckCircle2, ChevronDown } from "lucide-react";
import { STATUS_LIST } from "./StatusBadge";

export default function StatCards({ stats, status, onStatusChange }) {
  const cards = [
    { label: "Total Inquiries", value: stats?.total ?? 0, icon: FileText },
    { label: "New Inquiries", value: stats?.new ?? 0, icon: Mail },
    { label: "Contacted", value: stats?.contacted ?? 0, icon: Phone },
    { label: "Closed", value: stats?.closed ?? 0, icon: CheckCircle2 },
  ];

  return (
    <div className="grid grid-cols-2 gap-2.5 sm:gap-3 xl:grid-cols-[1fr_1fr_1fr_1fr_190px]">
      {cards.map(({ label, value, icon: Icon }) => (
        <div
          key={label}
          className="flex items-center gap-2.5 rounded-xl border border-line bg-surface p-3 sm:gap-3 sm:p-4"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-brand/10 text-brand sm:h-9 sm:w-9">
            <Icon size={16} />
          </span>
          <div className="min-w-0">
            <p className="truncate text-[11px] font-medium text-[#222] sm:text-[13px]">
              {label}
            </p>
            <p className="text-base leading-tight text-[#222] sm:text-lg">{value}</p>
          </div>
        </div>
      ))}

      <div className="relative col-span-2 xl:col-span-1 xl:self-center">
        <select
          value={status}
          onChange={(e) => onStatusChange(e.target.value)}
          className="h-11 w-full appearance-none rounded-lg border border-line bg-white px-4 text-xs outline-none focus:border-brand sm:h-[52px]"
        >
          <option value="all">All status</option>
          {STATUS_LIST.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
        <ChevronDown
          size={14}
          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2"
        />
      </div>
    </div>
  );
}