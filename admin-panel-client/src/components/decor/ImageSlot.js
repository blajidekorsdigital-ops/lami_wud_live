"use client";
/* eslint-disable @next/next/no-img-element */
import React, { useEffect, useRef, useState } from "react";
import { UploadCloud } from "lucide-react";
import ImageCropModal from "@/components/common/ImageCropModal";

const fmtSize = (b) => `${(b / 1048576).toFixed(1)} MB`;

// value: { url, name, size, file? } | null     onChange(next | null)
export default function ImageSlot({
  value,
  onChange,
  title = "Upload Image",
  hint = "PNG, JPG up to 10MB",
  maxMB = 10,
  allowWebp = false,
  dropHeight = "h-[130px]",
  viewLabel = "View Full",
  cropAspect = null,
  cropLabel = "",
}) {
  const inputRef = useRef(null);
  const blobRef = useRef(null);
  const [error, setError] = useState("");
  const [cropFile, setCropFile] = useState(null);

  useEffect(
    () => () => {
      if (blobRef.current) URL.revokeObjectURL(blobRef.current);
    },
    []
  );

  const revoke = () => {
    if (blobRef.current) {
      URL.revokeObjectURL(blobRef.current);
      blobRef.current = null;
    }
  };

  const applyFile = (file) => {
    setError("");
    revoke();
    blobRef.current = URL.createObjectURL(file);
    onChange({ url: blobRef.current, name: file.name, size: fmtSize(file.size), file });
  };

  const handlePick = (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    const allowed = ["image/png", "image/jpeg", ...(allowWebp ? ["image/webp"] : [])];
    if (!allowed.includes(file.type)) {
      return setError(allowWebp ? "Only JPG, PNG or WEBP allowed" : "Only PNG or JPG allowed");
    }
    if (file.size > maxMB * 1048576) return setError(`Image must be under ${maxMB}MB`);

    if (cropAspect) {
      setCropFile(file);
    } else {
      applyFile(file);
    }
  };

  const handleRemove = () => {
    revoke();
    setError("");
    onChange(null);
  };

  const accept = `image/png,image/jpeg${allowWebp ? ",image/webp" : ""}`;

  return (
    <div>
      {value ? (
        <div className="flex items-center gap-3 rounded-lg border border-line bg-surface p-3">
          <img
            src={value.url}
            alt={value.name}
            className="h-14 w-14 shrink-0 rounded-md object-cover sm:h-16 sm:w-16"
          />
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-[#222]">{value.name}</p>
            {value.size && <p className="mt-0.5 text-[10px] text-[#00000099]">{value.size}</p>}
            <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-medium">
              <button type="button" onClick={() => inputRef.current?.click()} className="text-brand hover:underline">
                Replace Image
              </button>
              <span className="text-[#00000033]">|</span>
              <button type="button" onClick={handleRemove} className="text-red-500 hover:underline">
                Remove
              </button>
              <span className="text-[#00000033]">|</span>
              <button
                type="button"
                onClick={() => window.open(value.url, "_blank")}
                className="text-[#444] hover:underline"
              >
                {viewLabel}
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className={`flex ${dropHeight} w-full flex-col items-center justify-center rounded-lg border border-dashed border-brand/60 bg-surface px-3 text-center transition-colors hover:bg-cream`}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand/10 text-brand">
            <UploadCloud size={16} />
          </span>
          <span className="mt-2 text-xs font-semibold text-[#222]">{title}</span>
          <span className="mt-1 text-[10px] text-[#00000080]">
            {hint}
            {cropLabel ? ` • Crop ${cropLabel}` : ""}
          </span>
        </button>
      )}

      <input ref={inputRef} type="file" accept={accept} onChange={handlePick} className="hidden" />
      {error && <p className="mt-1.5 text-[11px] text-red-500">{error}</p>}

      {cropFile && (
        <ImageCropModal
          file={cropFile}
          aspect={cropAspect}
          label={cropLabel}
          onConfirm={(cropped) => {
            setCropFile(null);
            applyFile(cropped);
          }}
          onCancel={() => setCropFile(null)}
        />
      )}
    </div>
  );
}