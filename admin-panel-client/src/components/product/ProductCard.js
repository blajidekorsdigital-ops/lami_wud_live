/* eslint-disable @next/next/no-img-element */
import React from "react";
import { Maximize2 } from "lucide-react";

export default function ProductCard({
  product,
  view = "grid",
  onEdit,
  onDelete,
  onPreview,
}) {
  const list = view === "list";
  const published = product.status === "Published";
  const cover =
    product.categoryData?.image?.url ||
    product.specsSection.imageUrl ||
    product.decorSection.items?.[0]?.url ||
    "";

  const btn =
    "h-8 flex-1 rounded-md border px-3 text-[11px] font-medium transition-colors";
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
        {cover ? (
          <img
            src={cover}
            alt={product.productName}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-xs text-[#00000055]">
            No Preview Image
          </div>
        )}

        {product.categoryName && (
          <span className="absolute left-2.5 top-2.5 rounded bg-brand-brown px-2 py-0.5 text-[10px] font-semibold text-white">
            {product.categoryName}
          </span>
        )}

        <button
          onClick={onPreview}
          aria-label="Preview product"
          className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-[#222] shadow hover:bg-white"
        >
          <Maximize2 size={12} />
        </button>
      </div>

      <div
        className={`flex flex-1 flex-col p-3.5 ${list ? "sm:justify-center" : ""}`}
      >
        <div className="flex items-start justify-between gap-2">
          <h3 className="min-w-0 truncate text-sm font-semibold text-[#222]">
            {product.productName}
          </h3>
          <span
            className={`shrink-0 rounded border px-2 py-0.5 text-[9px] font-medium ${
              published
                ? "border-green-200 bg-green-50 text-green-600"
                : "border-amber-200 bg-amber-50 text-amber-600"
            }`}
          >
            {product.status}
          </span>
        </div>

        <p className="mt-1 truncate text-[11px] text-[#00000080]">
          /{product.slug}
        </p>

        <div
          className={`mt-2.5 grid gap-1.5 text-[10px] text-[#444] ${list ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-2"}`}
        >
          <span className="rounded bg-surface px-2 py-1">
            Cards: {product.whatIsSection.cards.length}
          </span>
          <span className="rounded bg-surface px-2 py-1">
            Uses: {product.whereUsedSection.applicationImages.length}
          </span>
          <span className="rounded bg-surface px-2 py-1">
            Sizes: {product.specsSection.sizes.length}
          </span>
          <span className="rounded bg-surface px-2 py-1">
            Decors: {product.decorSection.items.length}
          </span>
        </div>

        <div
          className={`mt-auto flex flex-wrap gap-2 pt-3.5 ${list ? "sm:mt-3" : ""}`}
        >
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
