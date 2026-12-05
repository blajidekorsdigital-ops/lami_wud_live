"use client";
/* eslint-disable @next/next/no-img-element */
import React, { useEffect, useRef, useState } from "react";
import { UploadCloud, X } from "lucide-react";
import ImageCropModal from "@/components/common/ImageCropModal";

const MAX_SIZE_MB = 10;

// value: [{ url, file? }]   onChange(nextArray)
export default function MultiImageSlot({
  value = [],
  onChange,
  title = "Upload Images",
  hint = "PNG, JPG up to 10MB each",
  maxCount = 5,
  cropAspect = null,
  cropLabel = "",
}) {
  const inputRef = useRef(null);
  const blobsRef = useRef([]);
  const [error, setError] = useState("");
  const [cropQueue, setCropQueue] = useState([]);
  const [queueTotal, setQueueTotal] = useState(0);

  useEffect(() => {
    const blobs = blobsRef.current;
    return () => {
      blobs.forEach((b) => URL.revokeObjectURL(b));
    };
  }, []);

  const handlePick = (e) => {
    const picked = Array.from(e.target.files || []);
    e.target.value = "";
    if (!picked.length) return;

    if (value.length + picked.length > maxCount) {
      return setError(`Maximum ${maxCount} images allowed`);
    }

    const validFiles = [];
    for (const f of picked) {
      if (!["image/png", "image/jpeg", "image/webp"].includes(f.type)) {
        setError("Only PNG, JPG or WEBP allowed");
        continue;
      }
      if (f.size > MAX_SIZE_MB * 1048576) {
        setError(`Each image must be under ${MAX_SIZE_MB}MB`);
        continue;
      }
      validFiles.push(f);
    }

    if (!validFiles.length) return;
    setError("");

    if (cropAspect) {
      setQueueTotal(validFiles.length);
      setCropQueue(validFiles);
    } else {
      const items = validFiles.map((f) => {
        const url = URL.createObjectURL(f);
        blobsRef.current.push(url);
        return { url, file: f };
      });
      onChange([...value, ...items]);
    }
  };

  const advanceQueue = () => {
    setCropQueue((prev) => {
      const next = prev.slice(1);
      if (next.length === 0) setQueueTotal(0);
      return next;
    });
  };

  const handleCropConfirm = (croppedFile) => {
    const url = URL.createObjectURL(croppedFile);
    blobsRef.current.push(url);
    onChange([...value, { url, file: croppedFile }]);
    advanceQueue();
  };

  const removeAt = (i) => {
    const item = value[i];
    if (item.url && blobsRef.current.includes(item.url)) {
      URL.revokeObjectURL(item.url);
    }
    onChange(value.filter((_, idx) => idx !== i));
  };

  const currentCropIndex = queueTotal - cropQueue.length + 1;

  return (
    <div>
      {value.length > 0 && (
        <div className="mb-2 grid grid-cols-3 gap-2 sm:grid-cols-4">
          {value.map((img, i) => (
            <div key={i} className="group relative aspect-square">
              <img
                src={img.url}
                alt=""
                className="h-full w-full rounded-md border border-line object-cover"
              />
              <button
                type="button"
                onClick={() => removeAt(i)}
                aria-label="Remove image"
                className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-white shadow hover:bg-red-600"
              >
                <X size={11} />
              </button>
            </div>
          ))}
        </div>
      )}

      {value.length < maxCount && (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex h-[100px] w-full flex-col items-center justify-center rounded-lg border border-dashed border-brand/60 bg-surface px-3 text-center transition-colors hover:bg-cream"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand/10 text-brand">
            <UploadCloud size={16} />
          </span>
          <span className="mt-2 text-xs font-semibold text-[#222]">{title}</span>
          <span className="mt-1 text-[10px] text-[#00000080]">
            {hint}
            {cropLabel ? ` • Crop ${cropLabel}` : ""} · {value.length}/{maxCount} added
          </span>
        </button>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        multiple
        onChange={handlePick}
        className="hidden"
      />
      {error && <p className="mt-1.5 text-[11px] text-red-500">{error}</p>}

      {cropQueue.length > 0 && (
        <ImageCropModal
          file={cropQueue[0]}
          aspect={cropAspect}
          label={cropLabel}
          queueInfo={queueTotal > 1 ? `Image ${currentCropIndex} of ${queueTotal}` : ""}
          onConfirm={handleCropConfirm}
          onCancel={advanceQueue}
        />
      )}
    </div>
  );
}