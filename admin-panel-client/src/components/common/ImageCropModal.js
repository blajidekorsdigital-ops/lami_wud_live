"use client";
/* eslint-disable @next/next/no-img-element */
import React, { useEffect, useRef, useState } from "react";
import { X, ZoomIn, ZoomOut, RotateCcw, Check, Loader2 } from "lucide-react";

const getOutputMime = (type) =>
  ["image/png", "image/jpeg", "image/webp"].includes(type) ? type : "image/jpeg";

function CropModalInner({
  file,
  aspect = 16 / 9,
  label = "",
  queueInfo = "",
  onConfirm,
  onCancel,
}) {
  const boxRef = useRef(null);
  const imgRef = useRef(null);
  const dragRef = useRef(null);

  const [imgUrl, setImgUrl] = useState("");
  const [natural, setNatural] = useState(null);
  const [boxSize, setBoxSize] = useState({ w: 0, h: 0 });
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [busy, setBusy] = useState(false);

  // StrictMode-safe blob URL lifecycle
  useEffect(() => {
    const url = URL.createObjectURL(file);
    let active = true;

    queueMicrotask(() => {
      if (active) setImgUrl(url);
    });

    return () => {
      active = false;
      URL.revokeObjectURL(url);
    };
  }, [file]);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (rect) setBoxSize({ w: rect.width, h: rect.height });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape" && !busy) onCancel();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [busy, onCancel]);

  const baseScale =
    natural && boxSize.w > 0 && boxSize.h > 0
      ? Math.max(boxSize.w / natural.w, boxSize.h / natural.h)
      : 1;

  const displayScale = baseScale * zoom;
  const dispW = natural ? natural.w * displayScale : 0;
  const dispH = natural ? natural.h * displayScale : 0;

  const clampOffset = (x, y, z = zoom) => {
    if (!natural || !boxSize.w || !boxSize.h) return { x: 0, y: 0 };
    const s = baseScale * z;
    const maxX = Math.max(0, (natural.w * s - boxSize.w) / 2);
    const maxY = Math.max(0, (natural.h * s - boxSize.h) / 2);
    return {
      x: Math.min(maxX, Math.max(-maxX, x)),
      y: Math.min(maxY, Math.max(-maxY, y)),
    };
  };

  const clamped = clampOffset(offset.x, offset.y);

  const onPointerDown = (e) => {
    if (!natural) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      originX: clamped.x,
      originY: clamped.y,
    };
  };

  const onPointerMove = (e) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    setOffset(clampOffset(dragRef.current.originX + dx, dragRef.current.originY + dy));
  };

  const onPointerUp = () => {
    dragRef.current = null;
  };

  const handleZoomChange = (nextZoom) => {
    const z = Math.min(3, Math.max(1, nextZoom));
    setZoom(z);
    setOffset((prev) => clampOffset(prev.x, prev.y, z));
  };

  const handleReset = () => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  };

  const handleApply = async () => {
    if (!imgRef.current || !natural || !boxRef.current) return;
    setBusy(true);
    try {
      const rect = boxRef.current.getBoundingClientRect();
      const bw = rect.width;
      const bh = rect.height;

      const s = Math.max(bw / natural.w, bh / natural.h) * zoom;
      const dw = natural.w * s;
      const dh = natural.h * s;

      const maxX = Math.max(0, (dw - bw) / 2);
      const maxY = Math.max(0, (dh - bh) / 2);
      const cx = Math.min(maxX, Math.max(-maxX, offset.x));
      const cy = Math.min(maxY, Math.max(-maxY, offset.y));

      const imgLeft = (bw - dw) / 2 + cx;
      const imgTop = (bh - dh) / 2 + cy;

      const sx = Math.max(0, -imgLeft / s);
      const sy = Math.max(0, -imgTop / s);
      const sw = Math.min(natural.w - sx, bw / s);
      const sh = Math.min(natural.h - sy, bh / s);

      const MAX_DIM = 1600;
      let outW = Math.max(1, Math.round(sw));
      let outH = Math.max(1, Math.round(sh));
      if (outW > MAX_DIM || outH > MAX_DIM) {
        if (outW >= outH) {
          outH = Math.max(1, Math.round((outH / outW) * MAX_DIM));
          outW = MAX_DIM;
        } else {
          outW = Math.max(1, Math.round((outW / outH) * MAX_DIM));
          outH = MAX_DIM;
        }
      }

      const canvas = document.createElement("canvas");
      canvas.width = outW;
      canvas.height = outH;
      const ctx = canvas.getContext("2d");
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(imgRef.current, sx, sy, sw, sh, 0, 0, outW, outH);

      const mime = getOutputMime(file.type);
      const blob = await new Promise((resolve) =>
        canvas.toBlob(resolve, mime, 0.92)
      );

      if (!blob) throw new Error("Failed to crop image");

      const croppedFile = new File([blob], file.name, {
        type: mime,
        lastModified: Date.now(),
      });

      onConfirm(croppedFile);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-2.5 sm:p-4">
      <div
        onClick={() => !busy && onCancel()}
        className="absolute inset-0 bg-black/70"
      />
      <div className="relative flex max-h-[94dvh] w-full max-w-[520px] flex-col overflow-hidden rounded-xl bg-white shadow-2xl">
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between bg-brand-dark px-4 py-3 text-white sm:px-5">
          <div className="min-w-0">
            <h3 className="truncate text-sm font-semibold sm:text-base">
              Crop Image {label ? `(${label})` : ""}
            </h3>
            <p className="mt-0.5 text-[10px] text-white/65 sm:text-[11px]">
              {queueInfo ? `${queueInfo} • ` : ""}Drag to reposition, zoom to adjust
            </p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            disabled={busy}
            aria-label="Close cropper"
            className="ml-3 shrink-0 rounded p-1 hover:bg-white/10 disabled:opacity-50"
          >
            <X size={18} />
          </button>
        </div>

        {/* Crop viewport */}
        <div className="flex flex-1 flex-col items-center justify-center overflow-y-auto bg-[#1b1918] p-4 sm:p-6">
          <div
            ref={boxRef}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            style={{
              aspectRatio: String(aspect),
              maxHeight: "52dvh",
              width: aspect < 1 ? "min(100%, 320px)" : "100%",
            }}
            className="relative flex cursor-grab touch-none select-none items-center justify-center overflow-hidden rounded-lg border-2 border-brand bg-black shadow-lg active:cursor-grabbing"
          >
            {imgUrl && (
              <img
                ref={imgRef}
                src={imgUrl}
                alt="Crop preview"
                draggable={false}
                onLoad={(e) =>
                  setNatural({
                    w: e.currentTarget.naturalWidth,
                    h: e.currentTarget.naturalHeight,
                  })
                }
                style={
                  natural
                    ? {
                        width: `${dispW}px`,
                        height: `${dispH}px`,
                        transform: `translate(${clamped.x}px, ${clamped.y}px)`,
                      }
                    : { opacity: 0 }
                }
                className="pointer-events-none max-w-none select-none"
              />
            )}

            {/* Rule-of-thirds overlay */}
            <div className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3">
              {Array.from({ length: 9 }).map((_, idx) => (
                <div key={idx} className="border border-white/15" />
              ))}
            </div>
          </div>

          {/* Zoom Controls */}
          <div className="mt-4 flex w-full items-center gap-2.5 text-white">
            <button
              type="button"
              onClick={() => handleZoomChange(zoom - 0.15)}
              disabled={zoom <= 1}
              aria-label="Zoom out"
              className="rounded p-1.5 hover:bg-white/10 disabled:opacity-40"
            >
              <ZoomOut size={16} />
            </button>
            <input
              type="range"
              min={1}
              max={3}
              step={0.01}
              value={zoom}
              onChange={(e) => handleZoomChange(parseFloat(e.target.value))}
              className="h-1.5 flex-1 cursor-pointer accent-[#f68b1f]"
            />
            <button
              type="button"
              onClick={() => handleZoomChange(zoom + 0.15)}
              disabled={zoom >= 3}
              aria-label="Zoom in"
              className="rounded p-1.5 hover:bg-white/10 disabled:opacity-40"
            >
              <ZoomIn size={16} />
            </button>
            <button
              type="button"
              onClick={handleReset}
              title="Reset position & zoom"
              className="flex items-center gap-1 rounded border border-white/20 px-2 py-1 text-[10px] hover:bg-white/10"
            >
              <RotateCcw size={12} /> Reset
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="flex shrink-0 flex-col-reverse gap-2 border-t border-line bg-white px-4 py-3 sm:flex-row sm:justify-end sm:px-5">
          <button
            type="button"
            onClick={onCancel}
            disabled={busy}
            className="h-10 w-full rounded-md border border-line px-5 text-xs font-medium text-[#444] hover:bg-surface sm:h-9 sm:w-auto"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleApply}
            disabled={busy || !natural}
            className="flex h-10 w-full items-center justify-center gap-1.5 rounded-md bg-brand px-5 text-xs font-semibold text-white hover:opacity-90 disabled:opacity-50 sm:h-9 sm:w-auto"
          >
            {busy ? <Loader2 size={14} className="animate-spin" /> : <Check size={14} />}
            Apply Crop
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ImageCropModal({ file, ...props }) {
  if (!file) return null;
  const key = `${file.name}-${file.size}-${file.lastModified}`;
  return <CropModalInner key={key} file={file} {...props} />;
}