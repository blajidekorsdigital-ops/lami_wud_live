"use client";
/* eslint-disable @next/next/no-img-element */
import React, { useEffect } from "react";
import { X, Check } from "lucide-react";

export default function ProductPreview({ product, onClose, onEdit }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const { whatIsSection, whereUsedSection, specsSection, decorSection } = product;

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-2.5 sm:p-4">
      <div onClick={onClose} className="absolute inset-0 bg-black/50" />
      <div className="relative flex max-h-[92dvh] w-full max-w-[900px] flex-col overflow-hidden rounded-xl bg-white shadow-2xl">
        <div className="flex shrink-0 items-center justify-between bg-brand-dark px-4 py-3.5 text-white sm:px-5 sm:py-4">
          <div className="min-w-0">
            <h2 className="truncate text-base font-semibold">{product.productName}</h2>
            <p className="mt-0.5 truncate text-[11px] text-white/60">
              Category: {product.categoryName || "—"} • Slug: /{product.slug} • {product.status}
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

        <div className="flex-1 space-y-5 overflow-y-auto p-3.5 sm:space-y-6 sm:p-5">
          {/* 1. WHAT IS */}
          <section className="rounded-xl border border-line bg-[#f8f6f2] p-3.5 sm:p-4">
            <p className="text-[10px] font-bold uppercase tracking-widest text-brand">
              1. {whatIsSection.eyebrow || `WHAT IS ${product.productName.toUpperCase()}?`}
            </p>
            <h3 className="mt-1 whitespace-pre-line text-base font-semibold text-[#222] sm:text-lg">
              {whatIsSection.title || "—"}
            </h3>
            {whatIsSection.paragraphs.map((p, i) => (
              <p key={i} className="mt-2 text-xs leading-relaxed text-[#00000099]">
                {p}
              </p>
            ))}
            {whatIsSection.cards.length > 0 && (
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {whatIsSection.cards.map((c, i) => (
                  <div key={i} className="rounded-lg border border-line bg-white p-3">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded bg-orange-50 text-[11px] font-semibold text-brand">
                      0{i + 1}
                    </span>
                    <p className="mt-2 text-xs font-semibold text-[#222]">{c.title}</p>
                    <p className="mt-1 text-[11px] text-[#00000080]">{c.desc}</p>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* 2. WHERE IS IT USED */}
          <section className="rounded-xl border border-line bg-white p-3.5 sm:p-4">
            <p className="text-[10px] font-bold uppercase tracking-widest text-brand">
              2. {whereUsedSection.tag || "WHERE IS IT USED"}
            </p>
            <h3 className="mt-1 text-base font-semibold text-[#222] sm:text-lg">
              {whereUsedSection.title || "—"}
            </h3>
            {whereUsedSection.description && (
              <p className="mt-1.5 text-xs text-[#00000099]">{whereUsedSection.description}</p>
            )}
            {whereUsedSection.applicationsList.length > 0 && (
              <ul className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {whereUsedSection.applicationsList.map((a, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs text-[#444]">
                    <Check size={12} className="shrink-0 text-brand" />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            )}
            {whereUsedSection.applicationImages.length > 0 && (
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {whereUsedSection.applicationImages.map((img, i) => (
                  <div key={i} className="relative aspect-[4/5] overflow-hidden rounded-lg bg-[#efe9e2]">
                    <img src={img.url} alt={img.label} className="h-full w-full object-cover" />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 p-2 text-[11px] text-white">
                      {img.label}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* 3. THICKNESS & SIZES */}
          <section className="rounded-xl border border-line bg-[#f8f6f2] p-3.5 sm:p-4">
            <p className="text-[10px] font-bold uppercase tracking-widest text-brand">
              3. AVAILABLE THICKNESSES & SIZES
            </p>
            <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="space-y-3">
                <div>
                  <p className="text-xs font-semibold text-[#222]">Thickness Options</p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {specsSection.thicknesses.length > 0 ? (
                      specsSection.thicknesses.map((t) => (
                        <span
                          key={t}
                          className={`rounded border px-2.5 py-1 text-[11px] ${
                            t === specsSection.defaultThickness
                              ? "border-brand bg-orange-50 font-semibold text-brand"
                              : "border-line bg-white text-[#444]"
                          }`}
                        >
                          {t}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-[#00000066]">—</span>
                    )}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#222]">Available Sizes</p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {specsSection.sizes.length > 0 ? (
                      specsSection.sizes.map((s) => (
                        <span
                          key={s}
                          className={`rounded border px-2.5 py-1 text-[11px] ${
                            s === specsSection.defaultSize
                              ? "border-brand bg-orange-50 font-semibold text-brand"
                              : "border-line bg-white text-[#444]"
                          }`}
                        >
                          {s}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-[#00000066]">—</span>
                    )}
                  </div>
                </div>
              </div>
              <div className="aspect-[16/10] overflow-hidden rounded-lg bg-[#efe9e2]">
                {specsSection.imageUrl ? (
                  <img
                    src={specsSection.imageUrl}
                    alt="Thicknesses"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-xs text-[#00000055]">
                    No Image
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* 4. MADE MORE BEAUTIFUL */}
          <section className="rounded-xl border border-line bg-white p-3.5 sm:p-4">
            <p className="text-[10px] font-bold uppercase tracking-widest text-brand">
              4. {decorSection.tag || "MADE MORE BEAUTIFUL"}
            </p>
            <h3 className="mt-1 text-base font-semibold text-[#222] sm:text-lg">
              {decorSection.title || "—"}
            </h3>
            {decorSection.description && (
              <p className="mt-1 text-xs text-[#00000099]">{decorSection.description}</p>
            )}
            {decorSection.items.length > 0 && (
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {decorSection.items.map((d, i) => (
                  <div key={i} className="overflow-hidden rounded-lg border border-line bg-[#f7f5f1]">
                    <div className="aspect-[4/3] bg-[#efe9e2]">
                      <img src={d.url} alt={d.title} className="h-full w-full object-cover" />
                    </div>
                    <div className="p-2.5">
                      <p className="text-xs font-semibold text-[#222]">{d.title}</p>
                      <p className="mt-0.5 text-[11px] text-[#00000080]">{d.subtitle}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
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
            Edit Product →
          </button>
        </div>
      </div>
    </div>
  );
}