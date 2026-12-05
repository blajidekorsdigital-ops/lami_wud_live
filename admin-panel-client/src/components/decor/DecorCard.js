/* eslint-disable @next/next/no-img-element */
import React from "react";
import { Maximize2 } from "lucide-react";

export default function DecorCard({ design, view, onEdit, onDelete, onPreview }) {
  const list = view === "list";
  const published = design.status === "Published";

  const btn = "h-7 flex-1 rounded-md border px-3 text-[11px] font-medium transition-colors";
  const listBtn = list ? "sm:flex-none sm:px-4" : "";

  return (
    <div
      className={`overflow-hidden rounded-xl border border-line bg-white shadow-sm ${
        list ? "flex flex-col sm:flex-row" : "flex flex-col"
      }`}
    >
      <div
        className={`relative overflow-hidden bg-[#efe9e2] ${
          list ? "aspect-[16/9] sm:aspect-auto sm:w-[220px] sm:shrink-0" : "aspect-[16/10]"
        }`}
      >
        {design.materialImage && (
          <img
            src={design.materialImage}
            alt={design.name}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}

        {design.seriesName && (
          <span className="absolute left-2 top-2 rounded bg-brand-brown px-2 py-0.5 text-[10px] font-semibold text-white">
            {design.seriesName}
          </span>
        )}

        {design.isNew && (
          <span className="absolute bottom-2 left-2 rounded bg-brand px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white">
            New
          </span>
        )}

        <button
          onClick={onPreview}
          aria-label="Quick preview"
          className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-[#222] shadow hover:bg-white"
        >
          <Maximize2 size={12} />
        </button>
      </div>

      <div className={`flex flex-1 flex-col p-3.5 ${list ? "sm:justify-center" : ""}`}>
        <div className="flex items-start justify-between gap-2">
          <h3 className="min-w-0 truncate text-[13px] font-semibold text-[#222]">{design.name}</h3>
          <span
            className={`shrink-0 rounded border px-2 py-0.5 text-[9px] font-medium ${
              published
                ? "border-green-200 bg-green-50 text-green-600"
                : "border-amber-200 bg-amber-50 text-amber-600"
            }`}
          >
            {design.status}
          </span>
        </div>


        <div className={`mt-3 flex gap-2 ${list ? "sm:mt-4" : ""}`}>
          <button onClick={onEdit} className={`${btn} ${listBtn} border-line bg-surface text-[#444] hover:bg-cream`}>
            Edit
          </button>
          <button onClick={onDelete} className={`${btn} ${listBtn} border-red-200 bg-red-50 text-red-600 hover:bg-red-100`}>
            Delete
          </button>
          <button onClick={onPreview} className={`${btn} ${listBtn} border-line bg-white text-[#444] hover:bg-surface`}>
            Preview
          </button>
        </div>
      </div>
    </div>
  );
}