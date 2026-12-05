import React from "react";
import { Plus } from "lucide-react";

export default function AddCard({ title, subtitle, onClick, className = "" }) {
  return (
    <button
      onClick={onClick}
      className={`flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-brand bg-cream p-6 text-center transition-colors hover:bg-[#f3e6d2] ${className}`}
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white">
        <Plus size={20} />
      </span>
      <span className="mt-4 text-lg font-semibold text-brand-brown">{title}</span>
      <span className="mt-2 max-w-[240px] text-[11px] text-[#00000099]">{subtitle}</span>
    </button>
  );
}