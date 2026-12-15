"use client";
/* eslint-disable @next/next/no-img-element */
import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Layers,
  X,
  ZoomIn,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const heading =
  "mt-6 text-xs font-semibold uppercase tracking-wide text-[#222]";
const chip = "rounded-md border px-3 py-1.5 text-xs";

export default function DecorModal({ item, items, onSelect, onClose }) {
  //   const [thickness, setThickness] = useState("17mm");
  const [interior, setInterior] = useState(0);
  const [zoom, setZoom] = useState(false);

  const index = items.findIndex((x) => x.id === item.id);

  const select = (next) => {
    onSelect(next);
    setInterior(0);
  };

  const changeInterior = (direction) => {
    const total = item.interiors.length;
    if (total <= 1) return;

    setInterior((prev) => (prev + direction + total) % total);
  };

  useEffect(() => {
    document.body.style.overflow = "hidden";
    window.__lenis?.stop();
    return () => {
      document.body.style.overflow = "";
      window.__lenis?.start();
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      if (zoom) setZoom(false);
      else onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoom, onClose]);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-3 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        data-lenis-prevent
        className="max-h-[94dvh] w-full max-w-[1390px] overflow-y-auto rounded-3xl bg-white p-4 shadow-2xl sm:p-8"
      >
        <div className="mb-5 flex items-center justify-between">
          <Link
            href="/decors"
            className="flex items-center gap-2 text-sm font-medium text-[#222] hover:text-[#F68B1F]"
          >
            <ArrowLeft className="h-4 w-4" /> Back to All Series
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E9E4DF] hover:bg-[#F7F5F1]"
          >
            <X className="h-4 w-4 text-[#000000]" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[0.9fr_1.5fr_1.7fr] lg:gap-7">
          {/* Left: details */}
          <div className="order-2 flex flex-col rounded-xl border border-[#E9E4DF] p-5 shadow-sm lg:order-1">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#F68B1F]">
              {item.seriesName}
            </p>
            <h3 className="mt-1 text-2xl font-bold text-[#222]">
              {item.designName}
            </h3>
            {item.shortDescription && (
              <p className="mt-3 text-[13px] leading-relaxed text-[#00000099]">
                {item.shortDescription}
              </p>
            )}

            {/* <p className={heading}>Thickness Options</p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {THICKNESS.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setThickness(t)}
                  className={`${chip} ${
                    thickness === t ? "border-[#F68B1F] bg-[#F68B1F] text-white" : "border-[#E9E4DF] text-[#222]"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div> */}

            {item.availableSheetSizes?.length > 0 && (
              <>
                <p className={heading}>Available Sizes</p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {item.availableSheetSizes.map((s) => (
                    <span
                      key={s}
                      className={`${chip} border-[#E9E4DF] text-[#222]`}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </>
            )}

            {item.finishTextures?.length > 0 && (
              <>
                <p className={heading}>Finish & Texture</p>
                <p className="mt-2 text-xs text-[#00000099]">
                  {item.finishTextures.join(", ")}
                </p>
              </>
            )}

            <div className="mt-8 flex items-center gap-3 rounded-lg border border-[#FEF0DC] bg-[#FFF9F1] p-4 lg:mt-auto">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FEF0DC]">
                <Layers className="h-4 w-4 text-[#F68B1F]" />
              </span>
              <p className="text-xs leading-relaxed text-[#444]">
                High quality prelam surface on 100% woodbase core for superior
                performance and durability.
              </p>
            </div>
          </div>

          {/* Middle: swatch */}
          <div className="order-1 lg:order-2">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F7F5F1]">
              <img
                src={item.url}
                alt={item.designName}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setZoom(true)}
                aria-label="Zoom image"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow"
              >
                <ZoomIn className="h-4 w-4 text-[#000000]" />
              </button>
            </div>

            <div className="mt-4 flex justify-center gap-1.5">
              {items.map((x) => (
                <span
                  key={x.id}
                  className={`h-2 w-2 rounded-full ${x.id === item.id ? "bg-[#F68B1F]" : "bg-[#D9D9D9]"}`}
                />
              ))}
            </div>

            <div className="mt-3 flex items-center justify-between gap-3">
              <div className="flex gap-2 overflow-x-auto">
                {items.map((x) => (
                  <button
                    key={x.id}
                    type="button"
                    onClick={() => select(x)}
                    aria-label={x.designName}
                    className={`aspect-[4/3] w-20 shrink-0 overflow-hidden rounded-lg border-2 ${
                      x.id === item.id
                        ? "border-[#F68B1F]"
                        : "border-transparent"
                    }`}
                  >
                    <img
                      src={x.url}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
              <span className="shrink-0 text-xs text-[#00000080]">
                View: Front Swatch ({index + 1}/{items.length})
              </span>
            </div>
            <p className="mt-2 text-center text-xs text-[#00000066]">
              Products shown may vary from actual product. Please refer to
              actual sample.
            </p>
          </div>

          {/* Right: interior */}

          {/* Right: interior */}
          <div className="relative order-3 aspect-square self-start overflow-hidden rounded-xl bg-[#F7F5F1]">
            <AnimatePresence mode="wait">
              {item.interiors[interior] ? (
                <motion.img
                  key={item.interiors[interior]._id || interior}
                  src={item.interiors[interior].url}
                  alt={`${item.designName} interior`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ) : (
                <p className="flex h-full items-center justify-center text-xs text-[#00000066]">
                  No interior image
                </p>
              )}
            </AnimatePresence>

            {/* Label */}
            <span className="absolute right-3 top-3 z-10 rounded-md bg-white px-2.5 py-1 text-xs font-semibold uppercase text-[#000000]">
              See it in your space
            </span>

            {/* Previous button */}
            {item.interiors.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => changeInterior(-1)}
                  aria-label="Previous interior image"
                  className="absolute left-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-md transition hover:bg-white hover:scale-110"
                >
                  <ChevronLeft className="h-5 w-5 text-[#222]" />
                </button>

                {/* Next button */}
                <button
                  type="button"
                  onClick={() => changeInterior(1)}
                  aria-label="Next interior image"
                  className="absolute right-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-md transition hover:bg-white hover:scale-110"
                >
                  <ChevronRight className="h-5 w-5 text-[#222]" />
                </button>
              </>
            )}

            {/* Image indicators */}
            {item.interiors.length > 1 && (
              <div className="absolute inset-x-0 bottom-3 z-10 flex justify-center gap-2">
                {item.interiors.map((img, i) => (
                  <button
                    key={img._id || i}
                    type="button"
                    onClick={() => setInterior(i)}
                    aria-label={`Interior ${i + 1}`}
                    className={`h-2.5 w-2.5 rounded-full shadow transition-all ${
                      i === interior ? "scale-125 bg-[#F68B1F]" : "bg-white"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {zoom && (
        <div
          onClick={(e) => {
            e.stopPropagation();
            setZoom(false);
          }}
          className="fixed inset-0 z-[110] flex cursor-zoom-out items-center justify-center bg-black/90 p-4"
        >
          <img
            src={item.url}
            alt={item.designName}
            className="max-h-full max-w-full object-contain"
          />
        </div>
      )}
    </div>
  );
}
