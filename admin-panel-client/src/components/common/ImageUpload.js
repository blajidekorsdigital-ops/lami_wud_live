"use client";
/* eslint-disable @next/next/no-img-element */
import React, { useEffect, useRef, useState } from "react";
import { UploadCloud } from "lucide-react";
import ImageCropModal from "@/components/common/ImageCropModal";

const MAX_SIZE = 10 * 1024 * 1024;

export default function ImageUpload({
  initialUrl = "",
  title = "Upload Image",
  hint = "PNG, JPG up to 10MB",
  height = "h-[130px]",
  allowWebp = false,
  cropAspect = null,
  cropLabel = "",
  onFile,
}) {
  const inputRef = useRef(null);
  const blobRef = useRef(null);
  const [preview, setPreview] = useState(initialUrl);
  const [error, setError] = useState("");
  const [cropFile, setCropFile] = useState(null);

  useEffect(
    () => () => {
      if (blobRef.current) URL.revokeObjectURL(blobRef.current);
    },
    []
  );

  const applyFile = (file) => {
    setError("");
    if (blobRef.current) URL.revokeObjectURL(blobRef.current);
    blobRef.current = URL.createObjectURL(file);
    setPreview(blobRef.current);
    onFile(file);
  };

  const handlePick = (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    const allowed = ["image/png", "image/jpeg", ...(allowWebp ? ["image/webp"] : [])];
    if (!allowed.includes(file.type)) {
      setError(allowWebp ? "Only PNG, JPG or WEBP allowed" : "Only PNG or JPG allowed");
      return;
    }
    if (file.size > MAX_SIZE) {
      setError("Image must be 10MB or less");
      return;
    }

    if (cropAspect) {
      setCropFile(file);
    } else {
      applyFile(file);
    }
  };

  const accept = `image/png,image/jpeg${allowWebp ? ",image/webp" : ""}`;

  return (
    <div>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className={`relative flex ${height} w-full flex-col items-center justify-center overflow-hidden rounded-lg border border-dashed border-brand bg-cream text-center`}
      >
        {preview ? (
          <>
            <img src={preview} alt="Preview" className="absolute inset-0 h-full w-full object-cover" />
            <span className="absolute inset-x-0 bottom-0 bg-black/50 py-1.5 text-[11px] font-medium text-white">
              Click to replace image
            </span>
          </>
        ) : (
          <>
            <UploadCloud size={20} className="text-brand" />
            <span className="mt-2 text-xs font-semibold text-brand-brown">{title}</span>
            <span className="mt-1 text-[10px] text-[#00000099]">
              {hint}
              {cropLabel ? ` • Crop ${cropLabel}` : ""}
            </span>
          </>
        )}
      </button>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={handlePick}
        className="hidden"
      />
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