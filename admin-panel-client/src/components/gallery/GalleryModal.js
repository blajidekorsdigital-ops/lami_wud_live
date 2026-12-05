"use client";
import React, { useEffect, useRef, useState } from "react";
import { X, Loader2, Check, UploadCloud } from "lucide-react";
import { toast } from "react-toastify";
import Modal from "@/components/common/Modal";
import { useUnsavedGuard } from "@/components/common/UnsavedChangesGuard";
import { createGallery, updateGallery } from "@/services/galleryService";
import { getCategoryDropdown } from "@/services/categoryService";
import { getErrorMessage } from "@/utils/apiError";

const MAX_SIZE_MB = 10;

export default function GalleryModal({ image, existingCategories = [], onClose, onSaved }) {
  const isEdit = !!image;
  const inputRef = useRef(null);
  const blobUrlsRef = useRef([]);

  const [title, setTitle] = useState(image?.title ?? "");
  const [fetchedCategories, setFetchedCategories] = useState([]);
  const [categories, setCategories] = useState(image?.categoryIds ?? []);
  const [active, setActive] = useState(image?.active ?? true);
  const [files, setFiles] = useState([]); // [{ file, preview }]
  const [removedIds, setRemovedIds] = useState([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const categoryOptions =
    existingCategories.length > 0 ? existingCategories : fetchedCategories;

  useEffect(() => {
    if (existingCategories.length > 0) return;

    let cancelled = false;
    getCategoryDropdown(true)
      .then((list) => {
        if (!cancelled) setFetchedCategories(list);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [existingCategories.length]);

  useEffect(() => {
    const urls = blobUrlsRef.current;
    return () => {
      urls.forEach((u) => URL.revokeObjectURL(u));
    };
  }, []);

  const keptImages = (image?.imageItems ?? []).filter((i) => !removedIds.includes(i.id));

  const sameCategories =
    [...categories].sort().join("|") === [...(image?.categoryIds ?? [])].sort().join("|");

  const dirty =
    title !== (image?.title ?? "") ||
    !sameCategories ||
    active !== (image?.active ?? true) ||
    files.length > 0 ||
    removedIds.length > 0;

  const { requestClose, guardDialog } = useUnsavedGuard(dirty, onClose);

  const toggleCategory = (id) => {
    setCategories((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleFiles = (e) => {
    const picked = Array.from(e.target.files || []);
    e.target.value = "";

    const valid = [];
    for (const f of picked) {
      if (!["image/png", "image/jpeg", "image/webp"].includes(f.type)) {
        setError("Only PNG, JPG or WEBP allowed");
        continue;
      }
      if (f.size > MAX_SIZE_MB * 1048576) {
        setError(`Each image must be under ${MAX_SIZE_MB}MB`);
        continue;
      }
      const preview = URL.createObjectURL(f);
      blobUrlsRef.current.push(preview);
      valid.push({ file: f, preview });
    }
    if (valid.length) setError("");
    setFiles((prev) => [...prev, ...valid]);
  };

  const removeFile = (i) =>
    setFiles((prev) => {
      URL.revokeObjectURL(prev[i].preview);
      return prev.filter((_, idx) => idx !== i);
    });

  const handleSave = async () => {
    if (!title.trim()) return setError("Image title is required");
    if (categories.length === 0) return setError("Please select at least one category");
    if (!isEdit && files.length === 0) return setError("Please upload at least one image");
    if (isEdit && keptImages.length + files.length === 0)
      return setError("At least one image is required");

    setBusy(true);
    setError("");
    try {
      const payload = {
        title: title.trim(),
        categories,
        status: active ? "Active" : "Inactive",
        files: files.map((f) => f.file),
        removeImageIds: removedIds,
      };
      if (isEdit) await updateGallery(image.id, payload);
      else await createGallery(payload);

      toast.success(isEdit ? "Gallery image updated" : "Gallery image added");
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
      <Modal
        title={isEdit ? "Edit Gallery Image" : "Add Gallery Image"}
        onClose={requestClose}
        footer={
          <div className="flex gap-3">
            <button
              onClick={requestClose}
              disabled={busy}
              className="h-10 rounded-md border border-brand-brown bg-white px-7 text-xs font-medium text-brand-brown hover:bg-surface"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={busy || (isEdit && !dirty)}
              className="flex h-10 flex-1 items-center justify-center gap-2 rounded-md bg-brand-brown text-xs font-semibold text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {busy && <Loader2 size={14} className="animate-spin" />}
              {isEdit ? "Save Changes" : "Add Image"}
            </button>
          </div>
        }
      >
        {error && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-600">
            {error}
          </div>
        )}

        <label className="block text-[11px] text-[#00000099]">Image Title</label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter image title"
          className="mt-1.5 h-10 w-full rounded-md border border-line px-3 text-xs outline-none focus:border-brand"
        />

        <div className="mt-4 flex items-center justify-between">
          <label className="text-[11px] text-[#00000099]">
            Categories <span className="text-brand">*</span> (Select one or more)
          </label>
          {categories.length > 0 && (
            <span className="text-[10px] font-medium text-brand">
              {categories.length} selected
            </span>
          )}
        </div>

        {categoryOptions.length === 0 ? (
          <p className="mt-1.5 rounded-md border border-dashed border-line py-3 text-center text-[11px] text-[#00000066]">
            No categories available. Please create a category first.
          </p>
        ) : (
          <div className="mt-1.5 flex flex-wrap gap-1.5 rounded-md border border-line bg-surface/50 p-2.5">
            {categoryOptions.map((c) => {
              const selected = categories.includes(c.id);
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => toggleCategory(c.id)}
                  className={`flex h-8 items-center gap-1.5 rounded-full border px-3 text-[11px] font-medium transition-colors ${
                    selected
                      ? "border-brand bg-brand text-white"
                      : "border-line bg-white text-[#444] hover:bg-surface"
                  }`}
                >
                  {selected && <Check size={12} />}
                  {c.name}
                </button>
              );
            })}
          </div>
        )}

        <label className="mt-4 block text-[11px] text-[#00000099]">
          {isEdit ? `Images (${keptImages.length} existing)` : "Images"}
        </label>

        {isEdit && keptImages.length > 0 && (
          <div className="mt-1.5 grid grid-cols-3 gap-2 sm:grid-cols-4">
            {keptImages.map((img) => (
              <div key={img.id} className="relative aspect-square">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img.url} alt="" className="h-full w-full rounded-md object-cover" />
                <button
                  type="button"
                  onClick={() => setRemovedIds((ids) => [...ids, img.id])}
                  aria-label="Remove image"
                  className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-white shadow"
                >
                  <X size={11} />
                </button>
              </div>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="mt-2 flex h-[90px] w-full flex-col items-center justify-center rounded-lg border border-dashed border-brand bg-cream text-center hover:bg-[#f3e6d2]"
        >
          <UploadCloud size={18} className="text-brand" />
          <span className="mt-1.5 text-xs font-semibold text-brand-brown">
            {isEdit ? "Click to add more images" : "Click to upload images"}
          </span>
          <span className="mt-0.5 text-[10px] text-[#00000099]">PNG, JPG, WEBP up to 10MB each</span>
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          multiple
          onChange={handleFiles}
          className="hidden"
        />

        {files.length > 0 && (
          <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-4">
            {files.map((f, i) => (
              <div key={i} className="group relative aspect-square">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={f.preview} alt="" className="h-full w-full rounded-md object-cover" />
                <button
                  type="button"
                  onClick={() => removeFile(i)}
                  aria-label="Remove"
                  className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-white shadow"
                >
                  <X size={11} />
                </button>
              </div>
            ))}
          </div>
        )}

        <label className="mt-4 flex cursor-pointer items-center gap-2 text-xs text-[#222]">
          <input
            type="checkbox"
            checked={active}
            onChange={(e) => setActive(e.target.checked)}
            className="h-3.5 w-3.5 accent-[#f68b1f]"
          />
          Show on website gallery
        </label>
      </Modal>
      {guardDialog}
    </>
  );
}