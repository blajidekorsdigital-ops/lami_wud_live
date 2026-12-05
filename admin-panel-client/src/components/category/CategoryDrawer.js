"use client";
import React, { useState } from "react";
import { X, Plus, Loader2, Check, Trash2 } from "lucide-react";
import { toast } from "react-toastify";
import DrawerPortal from "@/components/common/DrawerPortal";
import ImageSlot from "@/components/decor/ImageSlot";
import { useUnsavedGuard } from "@/components/common/UnsavedChangesGuard";
import { createCategory, updateCategory } from "@/services/categoryService";
import { getErrorMessage } from "@/utils/apiError";

const PRESET_THICKNESS = ["3mm", "5mm", "8mm", "11mm", "17mm", "18mm", "25mm"];
const PRESET_SIZES = ["8ft x 6ft", "8ft x 4ft", "7ft x 4ft", "6ft x 3ft"];

const inputCls =
  "h-10 min-w-0 w-full rounded-md border border-line bg-surface px-3 text-xs outline-none focus:border-brand";

const Section = ({ no, title, children }) => (
  <section className="mt-6">
    <div className="border-b border-line pb-2">
      <h3 className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#222]">
        <span className="h-3.5 w-1 rounded-sm bg-brand" />
        {no}. {title}
      </h3>
    </div>
    <div className="mt-3">{children}</div>
  </section>
);

const Label = ({ children, required }) => (
  <label className="mb-1.5 mt-3.5 block text-xs font-semibold text-[#222]">
    {children} {required && <span className="text-brand">*</span>}
  </label>
);

const toggleIn = (arr, v) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

export default function CategoryDrawer({ category, onClose, onSaved }) {
  const isEdit = !!category;

  const [name, setName] = useState(category?.name ?? "");
  const [description, setDescription] = useState(category?.description ?? "");
  const [image, setImage] = useState(
    category?.image ? { url: category.image, name: category.imageFilename } : null
  );

  const [features, setFeatures] = useState(category?.features ?? []);
  const [featureInput, setFeatureInput] = useState("");

  const [bestFor, setBestFor] = useState(category?.bestFor ?? []);
  const [bestForInput, setBestForInput] = useState("");

  const [thicknessOptions, setThicknessOptions] = useState(category?.thicknessOptions ?? []);
  const [thicknessInput, setThicknessInput] = useState("");

  const [availableSizes, setAvailableSizes] = useState(category?.availableSizes ?? []);
  const [sizeInput, setSizeInput] = useState("");

  const [coreName, setCoreName] = useState(category?.core?.name ?? "");
  const [coreColor, setCoreColor] = useState(category?.core?.color ?? "#C8A97E");

  const [colors, setColors] = useState(category?.colors ?? []);
  const [colorHex, setColorHex] = useState("#8B6F47");
  const [colorName, setColorName] = useState("");

  const [error, setError] = useState("");
  const [busy, setBusy] = useState(null);

  const dirty =
    name !== (category?.name ?? "") ||
    description !== (category?.description ?? "") ||
    !!image?.file ||
    (isEdit && !!category?.image && !image) ||
    JSON.stringify(features) !== JSON.stringify(category?.features ?? []) ||
    JSON.stringify(bestFor) !== JSON.stringify(category?.bestFor ?? []) ||
    JSON.stringify(thicknessOptions) !== JSON.stringify(category?.thicknessOptions ?? []) ||
    JSON.stringify(availableSizes) !== JSON.stringify(category?.availableSizes ?? []) ||
    coreName !== (category?.core?.name ?? "") ||
    coreColor !== (category?.core?.color ?? "#C8A97E") ||
    JSON.stringify(colors) !== JSON.stringify(category?.colors ?? []);

  const canSaveDraft = !isEdit || dirty || category.status !== "Draft";
  const canPublish = !isEdit || dirty || category.status !== "Published";

  const { requestClose, guardDialog } = useUnsavedGuard(dirty, onClose, { escape: true });

  const addChip = (value, list, setList, clear) => {
    const clean = value.trim();
    if (!clean) return;
    if (!list.includes(clean)) setList([...list, clean]);
    clear("");
  };

  const addColor = () => {
    if (!colorHex) return;
    setColors([...colors, { name: colorName.trim(), hex: colorHex }]);
    setColorName("");
  };

  const save = async (status) => {
    if (!name.trim()) return setError("Category name is required");

    setBusy(status);
    setError("");
    try {
      const payload = {
        name: name.trim(),
        description: description.trim(),
        features,
        bestFor,
        thicknessOptions,
        availableSizes,
        core: { name: coreName.trim(), color: coreColor },
        colors,
        status,
        file: image?.file ?? null,
        removeImage: isEdit && !!category?.image && !image,
      };

      if (isEdit) await updateCategory(category.id, payload);
      else await createCategory(payload);

      toast.success(
        isEdit
          ? "Category updated"
          : status === "Published"
          ? "Category published"
          : "Category draft saved"
      );
      onSaved();
      onClose();
    } catch (err) {
      const msg = getErrorMessage(err);
      setError(msg);
      toast.error(msg);
    } finally {
      setBusy(null);
    }
  };

  const allThicknessChoices = Array.from(
    new Set([...PRESET_THICKNESS, ...thicknessOptions])
  );
  const allSizeChoices = Array.from(
    new Set([...PRESET_SIZES, ...availableSizes])
  );

  return (
    <>
      <DrawerPortal>
        <>
          <div onClick={requestClose} className="fixed inset-x-0 top-0 z-[60] h-dvh bg-black/40" />
          <aside className="fixed right-0 top-0 z-[70] flex h-dvh w-full max-w-[540px] flex-col bg-white shadow-2xl">
            <div className="flex shrink-0 items-start justify-between bg-brand-dark px-4 py-4 text-white sm:px-5">
              <div className="min-w-0">
                <h2 className="truncate text-base font-semibold">
                  {isEdit ? "Edit Category" : "Add New Category"}
                </h2>
                <p className="mt-1 text-[11px] text-white/60">
                  Used across Products, Blog & Gallery
                </p>
              </div>
              <button
                onClick={requestClose}
                aria-label="Close"
                className="ml-3 shrink-0 rounded p-1 hover:bg-white/10"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 pb-8 sm:px-5">
              {error && (
                <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-600">
                  {error}
                </div>
              )}

              <Section no={1} title="Basic Information">
                <Label required>Category Name</Label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. MDF Boards"
                  className={inputCls}
                />

                <Label>Description</Label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  placeholder="Short overview of this category..."
                  className="w-full resize-none rounded-md border border-line bg-surface p-3 text-xs outline-none focus:border-brand"
                />

              <Label>Category Image</Label>
<ImageSlot
  value={image}
  onChange={setImage}
  title="Upload Category Image"
  hint="PNG, JPG or WEBP up to 10MB"
  allowWebp
  cropAspect={16 / 9}
  cropLabel="16:9"
/>
              </Section>

              <Section no={2} title="Features & Best For">
                <Label>Key Features</Label>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    value={featureInput}
                    onChange={(e) => setFeatureInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addChip(featureInput, features, setFeatures, setFeatureInput);
                      }
                    }}
                    placeholder="e.g. Smooth Surface"
                    className={inputCls}
                  />
                  <button
                    type="button"
                    onClick={() => addChip(featureInput, features, setFeatures, setFeatureInput)}
                    className="flex h-10 shrink-0 items-center justify-center gap-1 rounded-md bg-brand px-4 text-xs font-semibold text-white hover:opacity-90"
                  >
                    <Plus size={13} /> Add
                  </button>
                </div>
                {features.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {features.map((f, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-2.5 py-1 text-[11px] text-[#222]"
                      >
                        {f}
                        <button
                          type="button"
                          onClick={() => setFeatures(features.filter((_, idx) => idx !== i))}
                          className="text-red-500 hover:text-red-700"
                        >
                          <X size={11} />
                        </button>
                      </span>
                    ))}
                  </div>
                )}

                <Label>Best For</Label>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    value={bestForInput}
                    onChange={(e) => setBestForInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addChip(bestForInput, bestFor, setBestFor, setBestForInput);
                      }
                    }}
                    placeholder="e.g. Wardrobes, TV & Wall Units"
                    className={inputCls}
                  />
                  <button
                    type="button"
                    onClick={() => addChip(bestForInput, bestFor, setBestFor, setBestForInput)}
                    className="flex h-10 shrink-0 items-center justify-center gap-1 rounded-md bg-brand px-4 text-xs font-semibold text-white hover:opacity-90"
                  >
                    <Plus size={13} /> Add
                  </button>
                </div>
                {bestFor.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {bestFor.map((b, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-2.5 py-1 text-[11px] text-[#222]"
                      >
                        {b}
                        <button
                          type="button"
                          onClick={() => setBestFor(bestFor.filter((_, idx) => idx !== i))}
                          className="text-red-500 hover:text-red-700"
                        >
                          <X size={11} />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </Section>

              <Section no={3} title="Thickness & Available Sizes">
                <Label>Thickness Options</Label>
                <div className="flex flex-wrap gap-1.5">
                  {allThicknessChoices.map((t) => {
                    const on = thicknessOptions.includes(t);
                    return (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setThicknessOptions((a) => toggleIn(a, t))}
                        className={`flex h-8 items-center gap-1 rounded-md border px-3 text-[11px] font-medium ${
                          on
                            ? "border-brand bg-brand text-white"
                            : "border-line bg-white text-[#444] hover:bg-surface"
                        }`}
                      >
                        {on && <Check size={12} />} {t}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-2.5 flex flex-col gap-2 sm:flex-row">
                  <input
                    value={thicknessInput}
                    onChange={(e) => setThicknessInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addChip(
                          thicknessInput,
                          thicknessOptions,
                          setThicknessOptions,
                          setThicknessInput
                        );
                      }
                    }}
                    placeholder="Custom thickness (e.g. 12mm)"
                    className={inputCls}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      addChip(
                        thicknessInput,
                        thicknessOptions,
                        setThicknessOptions,
                        setThicknessInput
                      )
                    }
                    className="h-10 shrink-0 rounded-md border border-line bg-surface px-4 text-xs font-medium text-[#222] hover:bg-cream"
                  >
                    Add
                  </button>
                </div>

                <Label>Available Sizes</Label>
                <div className="flex flex-wrap gap-1.5">
                  {allSizeChoices.map((s) => {
                    const on = availableSizes.includes(s);
                    return (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setAvailableSizes((a) => toggleIn(a, s))}
                        className={`flex h-8 items-center gap-1 rounded-md border px-3 text-[11px] font-medium ${
                          on
                            ? "border-brand bg-brand text-white"
                            : "border-line bg-white text-[#444] hover:bg-surface"
                        }`}
                      >
                        {on && <Check size={12} />} {s}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-2.5 flex flex-col gap-2 sm:flex-row">
                  <input
                    value={sizeInput}
                    onChange={(e) => setSizeInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addChip(sizeInput, availableSizes, setAvailableSizes, setSizeInput);
                      }
                    }}
                    placeholder="Custom size (e.g. 9ft x 4ft)"
                    className={inputCls}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      addChip(sizeInput, availableSizes, setAvailableSizes, setSizeInput)
                    }
                    className="h-10 shrink-0 rounded-md border border-line bg-surface px-4 text-xs font-medium text-[#222] hover:bg-cream"
                  >
                    Add
                  </button>
                </div>
              </Section>

              <Section no={4} title="Core & Colours / Finishes">
                <Label>Core</Label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={coreColor}
                    onChange={(e) => setCoreColor(e.target.value)}
                    className="h-10 w-12 shrink-0 cursor-pointer rounded-md border border-line bg-white p-1"
                  />
                  <input
                    value={coreName}
                    onChange={(e) => setCoreName(e.target.value)}
                    placeholder="e.g. Wood Fibre Core"
                    className={inputCls}
                  />
                </div>

                <Label>Colours & Finishes</Label>
                <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap">
                  <input
                    type="color"
                    value={colorHex}
                    onChange={(e) => setColorHex(e.target.value)}
                    className="h-10 w-12 shrink-0 cursor-pointer rounded-md border border-line bg-white p-1"
                  />
                  <input
                    value={colorName}
                    onChange={(e) => setColorName(e.target.value)}
                    placeholder="Finish / colour name (optional)"
                    className={`${inputCls} flex-1`}
                  />
                  <button
                    type="button"
                    onClick={addColor}
                    className="flex h-10 w-full shrink-0 items-center justify-center gap-1 rounded-md bg-brand px-4 text-xs font-semibold text-white hover:opacity-90 sm:w-auto"
                  >
                    <Plus size={13} /> Add
                  </button>
                </div>

                {colors.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {colors.map((c, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 rounded-full border border-line bg-surface py-1 pl-1.5 pr-2.5 text-[11px]"
                      >
                        <span
                          className="h-4 w-4 rounded-full border border-black/15"
                          style={{ backgroundColor: c.hex }}
                        />
                        <span className="text-[#222]">{c.name || c.hex}</span>
                        <button
                          type="button"
                          onClick={() => setColors(colors.filter((_, idx) => idx !== i))}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 size={11} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </Section>
            </div>

            <div className="flex shrink-0 flex-col-reverse gap-2 border-t border-line bg-white px-4 py-3.5 sm:flex-row sm:gap-3 sm:px-5 sm:py-4">
              <button
                onClick={() => save("Draft")}
                disabled={!!busy || !canSaveDraft}
                className="flex h-11 flex-1 items-center justify-center gap-2 rounded-md border border-brand-brown bg-white text-xs font-semibold text-brand-brown hover:bg-surface disabled:cursor-not-allowed disabled:opacity-50"
              >
                {busy === "Draft" && <Loader2 size={14} className="animate-spin" />}
                Save Draft
              </button>
              <button
                onClick={() => save("Published")}
                disabled={!!busy || !canPublish}
                className="flex h-11 flex-1 items-center justify-center gap-2 rounded-md bg-brand px-6 text-xs font-semibold text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {busy === "Published" && <Loader2 size={14} className="animate-spin" />}
                {isEdit ? "Update & Publish" : "Publish"}
              </button>
            </div>
          </aside>
          {guardDialog}
        </>
      </DrawerPortal>
    </>
  );
}