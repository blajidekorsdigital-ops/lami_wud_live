"use client";
import React, { useState } from "react";
import { X, Plus, Loader2 } from "lucide-react";
import { toast } from "react-toastify";
import ImageSlot from "@/components/decor/ImageSlot";
import { useUnsavedGuard } from "@/components/common/UnsavedChangesGuard";
import { createCollection } from "@/services/collectionService";
import { getErrorMessage } from "@/utils/apiError";

const fieldCls =
  "w-full rounded-md border border-line bg-surface px-3 text-xs outline-none placeholder:text-[#00000055] focus:border-brand";

export default function CollectionModal({ onClose, onSaved }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [cover, setCover] = useState(null);
  const [status, setStatus] = useState("Published");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // unsaved changes guard (also handles the Esc key)
  const dirty =
    name.trim() !== "" ||
    description.trim() !== "" ||
    !!cover ||
    status !== "Published";

  const { requestClose, guardDialog } = useUnsavedGuard(dirty, onClose, { escape: true });

  const handleCreate = async () => {
    if (!name.trim()) return setError("Series name is required");

    setBusy(true);
    setError("");
    try {
      await createCollection({
        type: "Collection",
        name: name.trim(),
        description: description.trim(),
        status,
        file: cover?.file ?? null,
      });
      toast.success("Series created");
      onSaved();
      onClose();
    } catch (err) {
      const msg = getErrorMessage(err);
      setError(msg);
      toast.error(msg);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <div className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-4">
        <div onClick={requestClose} className="absolute inset-0 bg-black/40" />
        <div className="relative flex max-h-[92dvh] w-full max-w-[460px] flex-col overflow-hidden rounded-xl bg-white shadow-2xl">
          <div className="flex shrink-0 items-center justify-between px-5 py-4">
            <h2 className="text-base font-semibold text-[#222]">Add New Series</h2>
            <button onClick={requestClose} aria-label="Close" className="rounded p-1 text-[#00000099] hover:bg-surface">
              <X size={18} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 pb-5">
            {error && (
              <div className="mb-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-600">
                {error}
              </div>
            )}

            <label className="block text-xs font-semibold text-[#222]">
              Series Name <span className="text-brand">*</span>
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Essential Series"
              className={`${fieldCls} mt-1.5 h-10`}
            />

            <label className="mt-4 block text-xs font-semibold text-[#222]">Short Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              placeholder="Enter a short description"
              className={`${fieldCls} mt-1.5 resize-none p-3`}
            />

            <label className="mt-4 block text-xs font-semibold text-[#222]">Cover Image</label>
            <div className="mt-1.5">
             <ImageSlot
  value={cover}
  onChange={setCover}
  title="Upload Cover Image"
  hint="Recommended: JPG, PNG, WEBP (up to 10MB)"
  maxMB={10}
  allowWebp
  dropHeight="h-[140px]"
  cropAspect={4 / 3}
  cropLabel="4:3"
/>
            </div>

            <label className="mt-4 block text-xs font-semibold text-[#222]">Status</label>
            <div className="mt-1.5 inline-flex rounded-lg border border-line bg-surface p-1">
              {["Published", "Draft"].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStatus(s)}
                  className={`flex items-center gap-1.5 rounded-md px-4 py-1.5 text-xs font-medium transition-colors ${
                    status === s
                      ? "border border-line bg-white text-[#222] shadow-sm"
                      : "border border-transparent text-[#00000099]"
                  }`}
                >
                  {s === "Published" && (
                    <span className={`h-1.5 w-1.5 rounded-full ${status === s ? "bg-green-600" : "bg-gray-400"}`} />
                  )}
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="flex shrink-0 items-center justify-end gap-2 border-t border-line px-5 py-3">
            <button
              onClick={requestClose}
              disabled={busy}
              className="h-9 rounded-md border border-line px-5 text-xs font-medium text-[#444] hover:bg-surface"
            >
              Cancel
            </button>
            <button
              onClick={handleCreate}
              disabled={busy}
              className="flex h-9 items-center gap-1.5 rounded-md bg-brand px-5 text-xs font-semibold text-white hover:opacity-90 disabled:opacity-60"
            >
              {busy ? <Loader2 size={13} className="animate-spin" /> : <Plus size={13} />}
              Create
            </button>
          </div>
        </div>
      </div>
      {guardDialog}
    </>
  );
}