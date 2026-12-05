import React from "react";

const getPages = (page, total) => {
  if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);
  if (page <= 3) return [1, 2, 3, "…", total];
  if (page >= total - 2) return [1, "…", total - 2, total - 1, total];
  return [1, "…", page, "…", total];
};

export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-end gap-1.5 px-4 py-4">
      {getPages(page, totalPages).map((p, i) =>
        p === "…" ? (
          <span key={`d${i}`} className="px-1 text-[10px] text-gray-400">
            …
          </span>
        ) : (
          <button
            key={p}
            onClick={() => onChange(p)}
            className={`h-6 min-w-6 rounded-md border px-1.5 text-[10px] font-medium transition-colors ${
              p === page
                ? "border-cream bg-cream text-brand-brown"
                : "border-line bg-white text-[#222] hover:bg-cream"
            }`}
          >
            {p}
          </button>
        )
      )}
    </div>
  );
}