"use client";
import React, { useState } from "react";
import { toast } from "react-toastify";
import {
  ArrowUp,
  ArrowDown,
  Trash2,
  Heading,
  Type,
  List,
  Image as ImageIcon,
  Quote,
  Code2,
  Link2,
  Lightbulb,
  MousePointerClick,
  UploadCloud,
  Table2,
  Plus,
  X,
} from "lucide-react";
import { BLOCK_TYPES, newBlock } from "@/utils/blogBlocks";
import RichTextEditor from "@/components/blogs/RichTextEditor";
import ImageCropModal from "@/components/common/ImageCropModal";

const ICONS = {
  heading: Heading,
  text: Type,
  list: List,
  image: ImageIcon,
  quote: Quote,
  code: Code2,
  link: Link2,
  proTip: Lightbulb,
  button: MousePointerClick,
  table: Table2,
};

const MAX_SIZE_MB = 10;

const baseCls =
  "rounded-md border border-line bg-white px-3 py-2 text-xs outline-none focus:border-brand";
const inputCls = `${baseCls} w-full`;

const HEADING_SIZES = {
  h1: "text-xl",
  h2: "text-lg",
  h3: "text-base",
  h4: "text-sm",
};

export default function BlockEditor({ blocks, onChange }) {
  const [cropTarget, setCropTarget] = useState(null); // { uid, file }

  const update = (id, patch) =>
    onChange(blocks.map((b) => (b.uid === id ? { ...b, ...patch } : b)));

  const add = (type) => onChange([...blocks, newBlock(type)]);

  const remove = (b) => {
    if (b.preview) URL.revokeObjectURL(b.preview);
    onChange(blocks.filter((x) => x.uid !== b.uid));
  };

  const move = (i, dir) => {
    const j = i + dir;
    if (j < 0 || j >= blocks.length) return;
    const next = [...blocks];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };

  const pickImage = (b, e) => {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    if (!["image/png", "image/jpeg", "image/webp"].includes(f.type))
      return toast.error("Only PNG, JPG or WEBP allowed");
    if (f.size > MAX_SIZE_MB * 1048576)
      return toast.error(`Image must be under ${MAX_SIZE_MB}MB`);

    setCropTarget({ uid: b.uid, file: f });
  };

  // ---------- Table helpers ----------
  const setHeader = (b, i, value) => {
    const headers = [...b.headers];
    headers[i] = value;
    update(b.uid, { headers });
  };

  const addColumn = (b) => {
    const headers = [...b.headers, `Column ${b.headers.length + 1}`];
    const rows = b.rows.map((row) => [...row, ""]);
    update(b.uid, { headers, rows });
  };

  const removeColumn = (b, i) => {
    if (b.headers.length <= 1) return;
    const headers = b.headers.filter((_, idx) => idx !== i);
    const rows = b.rows.map((row) => row.filter((_, idx) => idx !== i));
    update(b.uid, { headers, rows });
  };

  const setCell = (b, rowIdx, colIdx, value) => {
    const rows = b.rows.map((row, ri) =>
      ri === rowIdx ? row.map((cell, ci) => (ci === colIdx ? value : cell)) : row
    );
    update(b.uid, { rows });
  };

  const addRow = (b) => {
    update(b.uid, { rows: [...b.rows, b.headers.map(() => "")] });
  };

  const removeRow = (b, i) => {
    if (b.rows.length <= 1) return;
    update(b.uid, { rows: b.rows.filter((_, idx) => idx !== i) });
  };

  const fields = (b) => {
    switch (b.type) {
      case "heading":
        return (
          <div className="space-y-2.5">
            <div className="flex items-center gap-1.5">
              <span className="mr-1 text-[11px] text-[#00000099]">Size</span>
              {["h1", "h2", "h3", "h4"].map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => update(b.uid, { level: l })}
                  aria-pressed={b.level === l}
                  className={`h-8 min-w-10 rounded-md border px-3 text-xs font-semibold transition-colors ${
                    b.level === l
                      ? "border-brand-brown bg-brand-brown text-white"
                      : "border-line bg-white text-[#444] hover:bg-surface"
                  }`}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
            <input
              value={b.text}
              onChange={(e) => update(b.uid, { text: e.target.value })}
              placeholder="Type heading here..."
              className={`${inputCls} h-11 font-semibold text-brand-brown ${HEADING_SIZES[b.level]}`}
            />
          </div>
        );

      case "text":
      case "quote":
      case "proTip":
        return (
          <RichTextEditor
            value={b.text}
            onChange={(html) => update(b.uid, { text: html })}
            minHeight={b.type === "text" ? 96 : 72}
            placeholder={
              b.type === "quote"
                ? "Quote text"
                : b.type === "proTip"
                ? "Pro tip text"
                : "Write paragraph..."
            }
          />
        );

      case "code":
        return (
          <textarea
            value={b.text}
            onChange={(e) => update(b.uid, { text: e.target.value })}
            rows={4}
            placeholder="Code..."
            className={`${inputCls} resize-y font-mono`}
          />
        );

      case "list":
        return (
          <div className="space-y-2">
            <select
              value={b.style}
              onChange={(e) => update(b.uid, { style: e.target.value })}
              className={`${baseCls} w-44`}
            >
              <option value="bullet">Bullet list</option>
              <option value="number">Numbered list</option>
            </select>
            <textarea
              value={b.itemsText}
              onChange={(e) => update(b.uid, { itemsText: e.target.value })}
              rows={4}
              placeholder={"One line = one item\nItem 1\nItem 2"}
              className={`${inputCls} resize-y`}
            />
          </div>
        );

      case "link":
        return (
          <div className="space-y-2">
            <input
              value={b.text}
              onChange={(e) => update(b.uid, { text: e.target.value })}
              placeholder="Link text"
              className={inputCls}
            />
            <input
              value={b.href}
              onChange={(e) => update(b.uid, { href: e.target.value })}
              placeholder="https://..."
              className={inputCls}
            />
          </div>
        );

      case "button":
        return (
          <div className="space-y-2">
            <input
              value={b.text}
              onChange={(e) => update(b.uid, { text: e.target.value })}
              placeholder="Button label"
              className={inputCls}
            />
            <input
              value={b.href}
              onChange={(e) => update(b.uid, { href: e.target.value })}
              placeholder="https://..."
              className={inputCls}
            />
            <select
              value={b.buttonTarget}
              onChange={(e) => update(b.uid, { buttonTarget: e.target.value })}
              className={`${baseCls} w-48`}
            >
              <option value="_self">Same tab</option>
              <option value="_blank">New tab</option>
            </select>
          </div>
        );

      case "image": {
        const src = b.preview || b.imageUrl;
        return (
          <div>
            {src && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={src} alt="" className="mb-2 aspect-video w-full rounded-md object-cover" />
            )}
            <label className="flex h-16 cursor-pointer flex-col items-center justify-center rounded-md border border-dashed border-brand bg-cream text-center hover:bg-[#f3e6d2]">
              <UploadCloud size={16} className="text-brand" />
              <span className="mt-1 text-[11px] font-semibold text-brand-brown">
                {src ? "Change image (Crop 16:9)" : "Upload image (Crop 16:9)"}
              </span>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={(e) => pickImage(b, e)}
                className="hidden"
              />
            </label>
          </div>
        );
      }

      case "table":
        return (
          <div className="space-y-3">
            <input
              value={b.caption}
              onChange={(e) => update(b.uid, { caption: e.target.value })}
              placeholder="Table caption (optional) — e.g. MDF vs HMR Comparison"
              className={inputCls}
            />

            <div className="overflow-x-auto rounded-md border border-line">
              <table className="w-full min-w-[480px] border-collapse">
                <thead>
                  <tr>
                    {b.headers.map((h, ci) => (
                      <th key={ci} className="border-b border-line bg-surface p-1.5">
                        <div className="flex items-center gap-1">
                          <input
                            value={h}
                            onChange={(e) => setHeader(b, ci, e.target.value)}
                            placeholder={`Column ${ci + 1}`}
                            className="h-8 w-full min-w-[90px] rounded border border-line bg-white px-2 text-[11px] font-semibold outline-none focus:border-brand"
                          />
                          {b.headers.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeColumn(b, ci)}
                              aria-label="Remove column"
                              className="shrink-0 rounded p-1 text-[#00000066] hover:bg-red-50 hover:text-red-500"
                            >
                              <X size={12} />
                            </button>
                          )}
                        </div>
                      </th>
                    ))}
                    <th className="border-b border-line bg-surface p-1.5 align-middle">
                      <button
                        type="button"
                        onClick={() => addColumn(b)}
                        aria-label="Add column"
                        className="flex h-8 w-8 items-center justify-center rounded border border-dashed border-brand text-brand hover:bg-cream"
                      >
                        <Plus size={13} />
                      </button>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {b.rows.map((row, ri) => (
                    <tr key={ri}>
                      {row.map((cell, ci) => (
                        <td key={ci} className="border-b border-line p-1.5">
                          <input
                            value={cell}
                            onChange={(e) => setCell(b, ri, ci, e.target.value)}
                            placeholder="—"
                            className="h-8 w-full min-w-[90px] rounded border border-line bg-white px-2 text-[11px] outline-none focus:border-brand"
                          />
                        </td>
                      ))}
                      <td className="border-b border-line p-1.5 text-center">
                        {b.rows.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeRow(b, ri)}
                            aria-label="Remove row"
                            className="rounded p-1 text-[#00000066] hover:bg-red-50 hover:text-red-500"
                          >
                            <Trash2 size={12} />
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <button
              type="button"
              onClick={() => addRow(b)}
              className="flex items-center gap-1.5 rounded-md border border-line bg-white px-3 py-1.5 text-[11px] font-medium text-[#444] hover:bg-surface"
            >
              <Plus size={12} /> Add Row
            </button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div>
      {blocks.length === 0 && (
        <p className="rounded-md border border-dashed border-line py-6 text-center text-xs text-[#00000066]">
          No content yet. Add a block from below.
        </p>
      )}

      <div className="space-y-3">
        {blocks.map((b, i) => {
          const Icon = ICONS[b.type];
          const label = BLOCK_TYPES.find((t) => t.type === b.type)?.label;
          return (
            <div key={b.uid} className="rounded-lg border border-line bg-surface p-3">
              <div className="mb-2 flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[11px] font-semibold text-brand-brown">
                  <Icon size={13} /> {label}
                </span>
                <div className="flex items-center gap-0.5">
                  <button
                    type="button"
                    onClick={() => move(i, -1)}
                    disabled={i === 0}
                    aria-label="Move up"
                    className="rounded p-1 text-[#444] hover:bg-white disabled:opacity-30"
                  >
                    <ArrowUp size={13} />
                  </button>
                  <button
                    type="button"
                    onClick={() => move(i, 1)}
                    disabled={i === blocks.length - 1}
                    aria-label="Move down"
                    className="rounded p-1 text-[#444] hover:bg-white disabled:opacity-30"
                  >
                    <ArrowDown size={13} />
                  </button>
                  <button
                    type="button"
                    onClick={() => remove(b)}
                    aria-label="Delete block"
                    className="rounded p-1 text-[#00000066] hover:bg-red-50 hover:text-red-500"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
              {fields(b)}
            </div>
          );
        })}
      </div>

      <p className="mb-2 mt-4 text-[11px] text-[#00000099]">Add block</p>
      <div className="flex flex-wrap gap-1.5">
        {BLOCK_TYPES.map((t) => {
          const Icon = ICONS[t.type];
          return (
            <button
              key={t.type}
              type="button"
              onClick={() => add(t.type)}
              className="flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-[11px] font-medium text-[#222] hover:bg-surface"
            >
              <Icon size={12} /> {t.label}
            </button>
          );
        })}
      </div>

      {cropTarget && (
        <ImageCropModal
          file={cropTarget.file}
          aspect={16 / 9}
          label="16:9"
          onConfirm={(croppedFile) => {
            const target = blocks.find((x) => x.uid === cropTarget.uid);
            if (target?.preview) URL.revokeObjectURL(target.preview);
            update(cropTarget.uid, {
              file: croppedFile,
              preview: URL.createObjectURL(croppedFile),
            });
            setCropTarget(null);
          }}
          onCancel={() => setCropTarget(null)}
        />
      )}
    </div>
  );
}