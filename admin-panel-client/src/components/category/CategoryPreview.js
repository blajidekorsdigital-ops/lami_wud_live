"use client";
/* eslint-disable @next/next/no-img-element */
import React, { useEffect } from "react";
import { X, Check } from "lucide-react";

export default function CategoryPreview({ category, onClose, onEdit }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-2.5 sm:p-4">
      <div onClick={onClose} className="absolute inset-0 bg-black/50" />
      <div className="relative flex max-h-[92dvh] w-full max-w-[820px] flex-col overflow-hidden rounded-xl bg-white shadow-2xl">
        <div className="flex shrink-0 items-center justify-between bg-brand-dark px-4 py-3.5 text-white sm:px-5 sm:py-4">
          <div className="min-w-0">
            <h2 className="truncate text-base font-semibold">{category.name}</h2>
            <p className="mt-0.5 truncate text-[11px] text-white/60">
              Slug: /{category.slug} • {category.status}
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="ml-3 shrink-0 rounded p-1 hover:bg-white/10"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto bg-[#faf8f4] p-4 sm:p-5">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <h3 className="text-xl font-semibold text-[#222] sm:text-2xl">{category.name}</h3>
              <p className="mt-2.5 text-xs leading-relaxed text-[#00000099]">
                {category.description || "No description provided."}
              </p>

              {category.features.length > 0 && (
                <div className="mt-5">
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-[#00000066]">
                    Features
                  </p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {category.features.map((f, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 rounded-lg border border-line bg-white px-2.5 py-2 text-[11px] font-medium text-[#222]"
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-orange-50 text-brand">
                          <Check size={11} />
                        </span>
                        <span className="truncate">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {category.bestFor.length > 0 && (
                <div className="mt-5 border-t border-line pt-4">
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-[#00000066]">
                    Best For
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {category.bestFor.map((b, i) => (
                      <span
                        key={i}
                        className="rounded-md border border-line bg-white px-2.5 py-1 text-[11px] text-[#444]"
                      >
                        {b}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-4">
              <div className="aspect-[16/10] overflow-hidden rounded-xl bg-[#efe9e2]">
                {category.image ? (
                  <img
                    src={category.image}
                    alt={category.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-xs text-[#00000055]">
                    No Image
                  </div>
                )}
              </div>

              {category.thicknessOptions.length > 0 && (
                <div>
                  <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-[#00000066]">
                    Thickness Options
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {category.thicknessOptions.map((t) => (
                      <span
                        key={t}
                        className="rounded border border-line bg-white px-2.5 py-1 text-[11px] font-medium text-[#222]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {category.availableSizes.length > 0 && (
                <div>
                  <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-[#00000066]">
                    Available Sizes
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {category.availableSizes.map((s) => (
                      <span
                        key={s}
                        className="rounded border border-line bg-white px-2.5 py-1 text-[11px] font-medium text-[#222]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 border-t border-line pt-3 sm:grid-cols-2">
                <div>
                  <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-[#00000066]">
                    Core
                  </p>
                  <div className="flex items-center gap-2 text-xs font-medium text-[#222]">
                    <span
                      className="h-5 w-5 shrink-0 rounded border border-black/10"
                      style={{ backgroundColor: category.core?.color || "#C8A97E" }}
                    />
                    <span>{category.core?.name || "—"}</span>
                  </div>
                </div>

                <div>
                  <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-[#00000066]">
                    Colours & Finishes
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {category.colors.length > 0 ? (
                      category.colors.map((c, i) => (
                        <span
                          key={`${c.hex}-${i}`}
                          title={c.name || c.hex}
                          className="h-5 w-5 rounded-full border border-black/10"
                          style={{ backgroundColor: c.hex }}
                        />
                      ))
                    ) : (
                      <span className="text-xs text-[#00000066]">—</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex shrink-0 flex-col-reverse gap-2 border-t border-line bg-white px-4 py-3 sm:flex-row sm:justify-end sm:px-5">
          <button
            onClick={onClose}
            className="h-10 w-full rounded-md border border-line px-5 text-xs font-medium text-[#444] hover:bg-surface sm:h-9 sm:w-auto"
          >
            Close
          </button>
          <button
            onClick={onEdit}
            className="h-10 w-full rounded-md bg-brand px-5 text-xs font-semibold text-white hover:opacity-90 sm:h-9 sm:w-auto"
          >
            Edit Category →
          </button>
        </div>
      </div>
    </div>
  );
}