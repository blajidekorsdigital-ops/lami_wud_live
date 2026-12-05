/* eslint-disable @next/next/no-img-element */
"use client";
import React, { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export default function ImagePreview({ item, onClose }) {
  const images = item.images?.length ? item.images : item.image ? [item.image] : [];
  const [index, setIndex] = useState(0);
  const multiple = images.length > 1;

  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);
  const next = () => setIndex((i) => (i + 1) % images.length);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (images.length > 1 && e.key === "ArrowLeft") setIndex((i) => (i - 1 + images.length) % images.length);
      if (images.length > 1 && e.key === "ArrowRight") setIndex((i) => (i + 1) % images.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, images.length]);

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
      <div onClick={onClose} className="absolute inset-0 bg-black/80" />
      <button
        onClick={onClose}
        aria-label="Close"
        className="absolute right-5 top-5 z-10 text-white"
      >
        <X size={24} />
      </button>

      {multiple && (
        <>
          <button
            onClick={prev}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/15 p-2 text-white hover:bg-white/30 sm:left-6"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            onClick={next}
            aria-label="Next image"
            className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/15 p-2 text-white hover:bg-white/30 sm:right-6"
          >
            <ChevronRight size={22} />
          </button>
        </>
      )}

      <div className="relative max-h-full max-w-[900px]">
        <img
          src={images[index]}
          alt={item.title}
          className="max-h-[80vh] w-auto rounded-lg object-contain"
        />
        <p className="mt-3 text-center text-sm text-white">
          {item.title}{" "}
          <span className="text-white/60">
            {item.categories?.length ? `• ${item.categories.join(", ")}` : ""}
          </span>
          {multiple && (
            <span className="ml-2 text-xs text-white/60">
              ({index + 1}/{images.length})
            </span>
          )}
        </p>
      </div>
    </div>
  );
}