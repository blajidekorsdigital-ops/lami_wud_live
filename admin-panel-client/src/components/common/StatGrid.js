import React from "react";
import { ChevronDown } from "lucide-react";

// cards: [{ label, value, icon }]   options: [{ value, label }]
export default function StatGrid({ cards, status, onStatusChange, options }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-[1fr_1fr_1fr_1fr_190px]">
      {cards.map(({ label, value, icon: Icon }) => (
        <div key={label} className="flex items-center gap-3 rounded-xl bg-surface p-4">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-brand/10 text-brand">
            <Icon size={16} />
          </span>
          <div>
            <p className="text-[11px] text-[#00000099]">{label}</p>
            <p className="text-xl font-semibold leading-tight text-[#222]">{value ?? 0}</p>
          </div>
        </div>
      ))}

      <div className="relative self-center">
        <select
          value={status}
          onChange={(e) => onStatusChange(e.target.value)}
          className="h-[52px] w-full appearance-none rounded-lg border border-line bg-white px-4 text-xs outline-none focus:border-brand"
        >
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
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