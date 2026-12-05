"use client";
import React, { useEffect } from "react";
import { X } from "lucide-react";

export default function Modal({
  title,
  onClose,
  children,
  footer,
  maxWidth = "max-w-[520px]",
}) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
      <div onClick={onClose} className="absolute inset-0 bg-black/40" />
      <div
        className={`relative w-full ${maxWidth} overflow-hidden rounded-xl bg-white shadow-2xl`}
      >
        <div className="flex h-[58px] items-center justify-between bg-brand-brown px-5 text-white">
          <h2 className="text-[15px] font-semibold">{title}</h2>
          <button onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>
        <div className="px-5 py-5">{children}</div>
        {footer && <div className="bg-surface px-5 py-4">{footer}</div>}
      </div>
    </div>
  );
}