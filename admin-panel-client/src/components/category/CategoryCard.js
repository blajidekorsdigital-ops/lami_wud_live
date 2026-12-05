/* eslint-disable @next/next/no-img-element */
import React from "react";
import { Maximize2 } from "lucide-react";

export default function CategoryCard({
  category,
  index,
  view = "grid",
  onEdit,
  onDelete,
  onPreview,
}) {
  const list = view === "list";
  const published = category.status === "Published";
  const num = String(index + 1).padStart(2, "0");

  const btn = "h-8 flex-1 rounded-md border px-3 text-[11px] font-medium transition-colors";
  const listBtn = list ? "sm:flex-none sm:px-4" : "";

  return (
    <div
      className={`overflow-hidden rounded-xl border border-line bg-white shadow-sm ${
        list ? "flex flex-col sm:flex-row" : "flex flex-col"
      }`}
    >
      <div
        className={`relative overflow-hidden bg-[#efe9e2] ${
          list
            ? "aspect-[16/9] sm:aspect-auto sm:w-[220px] sm:shrink-0"
            : "aspect-[16/10]"
        }`}
      >
        {category.image ? (
          <img
            src={category.image}
            alt={category.name}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-xs text-[#00000055]">
            No Image
          </div>
        )}

        <span className="absolute left-2.5 top-2.5 rounded-md bg-brand px-2 py-0.5 text-[11px] font-bold text-white">
          {num}
        </span>

        <button
          onClick={onPreview}
          aria-label="Preview category"
          className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-[#222] shadow hover:bg-white"
        >
          <Maximize2 size={12} />
        </button>
      </div>

      <div className={`flex flex-1 flex-col p-3.5 ${list ? "sm:justify-center" : ""}`}>
        <div className="flex items-start justify-between gap-2">
          <h3 className="min-w-0 truncate text-sm font-semibold text-[#222]">
            {category.name}
          </h3>
          <span
            className={`shrink-0 rounded border px-2 py-0.5 text-[9px] font-medium ${
              published
                ? "border-green-200 bg-green-50 text-green-600"
                : "border-amber-200 bg-amber-50 text-amber-600"
            }`}
          >
            {category.status}
          </span>
        </div>

        <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-[#00000099]">
          {category.description || "No description"}
        </p>

        {category.thicknessOptions.length > 0 && (
          <div className="mt-2.5 flex flex-wrap gap-1">
            {category.thicknessOptions.slice(0, 4).map((t) => (
              <span
                key={t}
                className="rounded border border-line bg-surface px-1.5 py-0.5 text-[10px] text-[#444]"
              >
                {t}
              </span>
            ))}
            {category.thicknessOptions.length > 4 && (
              <span className="px-1 text-[10px] text-brand">
                +{category.thicknessOptions.length - 4}
              </span>
            )}
          </div>
        )}

        {category.colors.length > 0 && (
          <div className="mt-2.5 flex items-center gap-1.5">
            {category.colors.slice(0, 6).map((c, i) => (
              <span
                key={`${c.hex}-${i}`}
                title={c.name || c.hex}
                className="h-3.5 w-3.5 rounded-full border border-black/10"
                style={{ backgroundColor: c.hex }}
              />
            ))}
            {category.colors.length > 6 && (
              <span className="text-[10px] font-medium text-brand">
                +{category.colors.length - 6} More
              </span>
            )}
          </div>
        )}

        <div className={`mt-auto flex flex-wrap gap-2 pt-3.5 ${list ? "sm:mt-3" : ""}`}>
          <button
            onClick={onEdit}
            className={`${btn} ${listBtn} border-line bg-surface text-[#444] hover:bg-cream`}
          >
            Edit
          </button>
          <button
            onClick={onDelete}
            className={`${btn} ${listBtn} border-red-200 bg-red-50 text-red-600 hover:bg-red-100`}
          >
            Delete
          </button>
          <button
            onClick={onPreview}
            className={`${btn} ${listBtn} border-line bg-white text-[#444] hover:bg-surface`}
          >
            Preview
          </button>
        </div>
      </div>
    </div>
  );
}