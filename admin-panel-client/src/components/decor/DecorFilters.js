"use client";
import React, { useEffect, useState } from "react";
import { Search, ChevronDown, RotateCcw, LayoutGrid, List, Plus, History } from "lucide-react";

const Select = ({ value, onChange, children }) => (
  <div className="relative min-w-[120px] flex-1 sm:flex-none">
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="h-9 w-full appearance-none rounded-md border border-line bg-white pl-3 pr-7 text-[11px] text-[#444] outline-none focus:border-brand"
    >
      {children}
    </select>
    <ChevronDown size={12} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
  </div>
);

export default function DecorFilters({
  filters,
  seriesList,
  counts,
  view,
  onSearch,
  onFilter,
  onViewChange,
  onAddCollection,
  onHistory,
  onReset,
}) {
  const [q, setQ] = useState(filters.search);

  // typing nirutha 400ms apram search
  useEffect(() => {
    const t = setTimeout(() => {
      if (q !== filters.search) onSearch(q);
    }, 400);
    return () => clearTimeout(t);
  }, [q, filters.search, onSearch]);

  const isFiltered =
    q.trim() !== "" ||
    filters.series !== "all" ||
    filters.status !== "all";

  return (
    <div className="rounded-xl border border-line bg-white p-3 sm:p-4">
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex h-9 w-full items-center gap-2 rounded-md border border-line bg-surface px-3 sm:w-[230px]">
          <Search size={13} className="shrink-0 text-[#00000066]" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search design name..."
            className="min-w-0 flex-1 bg-transparent text-[11px] outline-none"
          />
        </div>

        <Select value={filters.series} onChange={(v) => onFilter({ series: v })}>
          <option value="all">All Series</option>
          {seriesList.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </Select>

        <Select value={filters.status} onChange={(v) => onFilter({ status: v })}>
          <option value="all">All Status</option>
          <option value="Published">Published</option>
          <option value="Draft">Draft</option>
        </Select>

        <div className="flex w-full items-center gap-2 sm:ml-auto sm:w-auto">
          <button
            onClick={onAddCollection}
            className="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-md bg-brand px-3 text-[11px] font-semibold text-white hover:opacity-90 sm:flex-none"
          >
            <Plus size={13} /> Add New Series
          </button>
          <button
            onClick={onHistory}
            className="flex h-9 items-center gap-1.5 rounded-md border border-line bg-white px-3 text-[11px] text-[#444] hover:bg-surface"
          >
            <History size={12} /> History
          </button>
          <button
            onClick={onReset}
            disabled={!isFiltered}
            className="flex h-9 items-center gap-1.5 rounded-md border border-line bg-surface px-3 text-[11px] text-[#444] hover:bg-cream disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-surface"
          >
            <RotateCcw size={12} /> Reset
          </button>
          <div className="flex overflow-hidden rounded-md border border-line">
            {[
              { id: "grid", icon: LayoutGrid },
              { id: "list", icon: List },
            ].map(({ id, icon: Icon }) => (
              <button
                key={id}
                onClick={() => onViewChange(id)}
                aria-label={`${id} view`}
                className={`flex h-9 w-9 items-center justify-center ${
                  view === id ? "bg-surface text-brand-dark" : "bg-white text-[#00000066]"
                }`}
              >
                <Icon size={14} />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Series chips */}
      {seriesList.length > 0 && (
        <div className="mt-3 flex items-center gap-3 border-t border-line pt-3">
          <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wider text-[#00000066]">
            Series:
          </span>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {seriesList.map((c) => {
              const active = filters.series === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => onFilter({ series: active ? "all" : c.id })}
                  className={`flex shrink-0 items-center gap-1.5 rounded-md px-3 py-1.5 text-[11px] font-medium transition-colors ${
                    active ? "bg-brand-dark text-white" : "bg-surface text-[#444] hover:bg-cream"
                  }`}
                >
                  {c.name}
                  <span
                    className={`rounded px-1.5 py-px text-[9px] ${
                      active ? "bg-white/20" : "bg-white text-[#00000099]"
                    }`}
                  >
                    {counts?.[c.id] ?? 0}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}