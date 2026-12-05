"use client";
/* eslint-disable @next/next/no-img-element */
import React, { useEffect } from "react";
import { X } from "lucide-react";
import { openSpecsheet } from "@/utils/specsheet";

const Row = ({ label, children }) => (
  <div className="flex items-baseline justify-between gap-3 border-b border-[#f0e3cf] py-2 text-xs">
    <span className="text-[#00000099]">{label}</span>
    <span className="text-right font-semibold text-[#222]">{children}</span>
  </div>
);

const Tile = ({ label, tag, tagCls, image, overlay, emptyText }) => (
  <div>
    <div className="flex items-center justify-between gap-2 border-b border-line pb-1.5">
      <span className="text-[10px] font-semibold uppercase tracking-wide text-[#444]">{label}</span>
      <span className={`rounded px-2 py-0.5 text-[9px] font-semibold ${tagCls}`}>{tag}</span>
    </div>
    <div className="relative mt-2 aspect-[16/8] overflow-hidden rounded-lg bg-[#efe9e2]">
      {image ? (
        <img src={image} alt={label} className="h-full w-full object-cover" />
      ) : (
        <div className="flex h-full items-center justify-center px-3 text-center text-[11px] text-[#00000066]">
          {emptyText}
        </div>
      )}
      {image && (
        <span className="absolute right-2 top-2 rounded bg-brand px-2 py-0.5 text-[9px] font-semibold text-white">
          {overlay}
        </span>
      )}
    </div>
  </div>
);

export default function DecorPreview({ design, onClose, onEdit }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const published = design.status === "Published";
  const core = design.features?.find((f) => /core/i.test(f)) || "—";

  const handleSpecsheet = () => {
    if (!openSpecsheet(design, design.seriesName)) {
      alert("Popup blocked. Please allow popups to download the specsheet.");
    }
  };

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-4">
      <div onClick={onClose} className="absolute inset-0 bg-black/50" />
      <div className="relative flex max-h-[92dvh] w-full max-w-[720px] flex-col overflow-hidden rounded-xl bg-white shadow-2xl">
        <div className="flex shrink-0 items-start justify-between bg-brand-dark px-5 py-4 text-white">
          <div className="flex min-w-0 items-start gap-3">
            <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-brand" />
            <div className="min-w-0">
              <h2 className="truncate text-base font-semibold">Quick Preview — {design.name}</h2>
              <p className="mt-0.5 text-[11px] text-white/60">
  {design.seriesName || "Decor Design"}
</p>
            </div>
          </div>
          <button onClick={onClose} aria-label="Close" className="ml-3 shrink-0 rounded p-1 hover:bg-white/10">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Tile
              label="Material Swatch (Close-up)"
              tag="HIGH RES"
              tagCls="bg-green-50 text-green-600"
              image={design.materialImage}
              overlay="Swatch"
              emptyText="No material image"
            />
            <Tile
              label="Applied In-situ Scene"
              tag="3D RENDER"
              tagCls="bg-blue-50 text-blue-600"
              image={design.appliedImage}
              overlay="In-Situ"
              emptyText="No applied interior image uploaded"
            />
          </div>

          <div className="mt-4 grid grid-cols-1 gap-x-8 rounded-lg border border-[#f0e3cf] bg-[#fdf6ea] px-4 py-2 sm:grid-cols-2">
            <Row label="Design Series">{design.seriesName || "—"}</Row>
            <Row label="Available Sizes">{design.sizes?.join(", ") || "—"}</Row>
            <Row label="Core Material">{core}</Row>
            <Row label="Catalog Status">
              <span className={published ? "text-green-700" : "text-amber-600"}>
                ● {published ? "Published" : "Draft"}
                {design.visible ? " • Visible on website" : " • Hidden from website"}
              </span>
            </Row>
          </div>

          {design.description && (
            <p className="mt-4 border-l-[3px] border-brand pl-3 text-xs italic leading-relaxed text-[#444]">
              &ldquo;{design.description}&rdquo;
            </p>
          )}
        </div>

        {/* Footer: mobile la full-width stacked, sm+ la ore row */}
        <div className="flex shrink-0 flex-col gap-2 border-t border-line bg-white px-4 py-3 sm:flex-row sm:items-center sm:px-5">
          <button
            onClick={onClose}
            className="h-10 w-full rounded-md border border-line px-5 text-xs font-medium text-[#444] hover:bg-surface sm:h-9 sm:w-auto"
          >
            Close Preview
          </button>
          <div className="flex flex-col gap-2 sm:ml-auto sm:flex-row">
            <button
              onClick={handleSpecsheet}
              className="flex h-10 items-center justify-center whitespace-nowrap rounded-md bg-brand-dark px-4 text-xs font-medium text-white hover:opacity-90 sm:h-9"
            >
              Download Specsheet (PDF)
            </button>
            <button
              onClick={onEdit}
              className="flex h-10 items-center justify-center gap-1 whitespace-nowrap rounded-md bg-brand px-4 text-xs font-semibold text-white hover:opacity-90 sm:h-9"
            >
              Edit in Drawer →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}