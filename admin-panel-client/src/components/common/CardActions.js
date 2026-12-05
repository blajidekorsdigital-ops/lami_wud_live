import React from "react";
import { Pencil, Trash2, Eye } from "lucide-react";

export default function CardActions({ onEdit, onDelete, onPreview }) {
  return (
    <div className="grid grid-cols-3 gap-2">
      <button
        onClick={onEdit}
        className="flex h-8 items-center justify-center gap-1.5 rounded-md bg-brand-brown text-[11px] font-semibold text-white hover:opacity-90"
      >
        <Pencil size={12} /> Edit
      </button>
      <button
        onClick={onDelete}
        className="flex h-8 items-center justify-center gap-1.5 rounded-md border border-red-400 bg-white text-[11px] font-semibold text-red-500 hover:bg-red-50"
      >
        <Trash2 size={12} /> Delete
      </button>
      <button
        onClick={onPreview}
        className="flex h-8 items-center justify-center gap-1.5 rounded-md border border-[#444] bg-white text-[11px] font-semibold text-[#222] hover:bg-surface"
      >
        <Eye size={12} /> Preview
      </button>
    </div>
  );
}