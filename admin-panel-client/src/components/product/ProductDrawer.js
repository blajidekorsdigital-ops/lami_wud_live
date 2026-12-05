"use client";
/* eslint-disable @next/next/no-img-element */
import React, { useEffect, useRef, useState } from "react";
import { X, Plus, Trash2, Loader2, Check, ChevronDown, UploadCloud } from "lucide-react";
import { toast } from "react-toastify";
import DrawerPortal from "@/components/common/DrawerPortal";
import ImageSlot from "@/components/decor/ImageSlot";
import ImageCropModal from "@/components/common/ImageCropModal";
import { useUnsavedGuard } from "@/components/common/UnsavedChangesGuard";
import { createProduct, updateProduct } from "@/services/productService";
import { getErrorMessage } from "@/utils/apiError";

const PRESET_THICKNESS = ["3mm", "5mm", "8mm", "11mm", "17mm", "18mm", "25mm"];
const PRESET_SIZES = ["8ft x 6ft", "8ft x 4ft", "7ft x 4ft", "6ft x 3ft"];

const MAX_APP_IMAGES = 8;
const MAX_DECOR_ITEMS = 4;
const MAX_SIZE_MB = 10;

const inputCls =
  "h-10 min-w-0 w-full rounded-md border border-line bg-surface px-3 text-xs outline-none focus:border-brand";

const Section = ({ no, title, subtitle, children }) => (
  <section className="mt-5 rounded-xl border border-line bg-white p-3.5 sm:p-4">
    <div className="border-b border-line pb-2">
      <h3 className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#222]">
        <span className="h-3.5 w-1 rounded-sm bg-brand" />
        {no}. {title}
      </h3>
      {subtitle && <p className="mt-1 text-[10px] text-[#00000080]">{subtitle}</p>}
    </div>
    <div className="mt-3 space-y-3">{children}</div>
  </section>
);

const Label = ({ children, required }) => (
  <label className="mb-1 block text-xs font-semibold text-[#222]">
    {children} {required && <span className="text-brand">*</span>}
  </label>
);

const toggleIn = (arr, v) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

const getShortCategoryName = (name = "") =>
  name.replace(/\s+Boards$/i, "").trim().toUpperCase();

export default function ProductDrawer({
  product,
  categories,
  usedCategoryIds = [],
  onClose,
  onSaved,
}) {
  const isEdit = !!product;
  const blobUrlsRef = useRef([]);

  useEffect(() => {
    const urls = blobUrlsRef.current;
    return () => {
      urls.forEach((u) => URL.revokeObjectURL(u));
    };
  }, []);

  const [categoryId, setCategoryId] = useState(product?.categoryId ?? "");
  const [productName, setProductName] = useState(product?.productName ?? "");
  const [heroTag, setHeroTag] = useState(product?.heroTag ?? "ENGINEERED WOOD PANEL");
  const [visible, setVisible] = useState(product?.visible ?? true);

  // Section 1: WHAT IS...?
  const [whatEyebrow, setWhatEyebrow] = useState(product?.whatIsSection?.eyebrow ?? "");
  const [whatTitle, setWhatTitle] = useState(product?.whatIsSection?.title ?? "");
  const [paragraphs, setParagraphs] = useState(
    product?.whatIsSection?.paragraphs?.length ? product.whatIsSection.paragraphs : [""]
  );
  const [cards, setCards] = useState(
    product?.whatIsSection?.cards?.length
      ? product.whatIsSection.cards
      : [{ title: "", desc: "" }]
  );

  // Section 2: WHERE IS IT USED? (max 8 images, 4:5 crop)
  const [whereTag, setWhereTag] = useState(
    product?.whereUsedSection?.tag ?? "WHERE IS IT USED"
  );
  const [whereTitle, setWhereTitle] = useState(product?.whereUsedSection?.title ?? "");
  const [whereDesc, setWhereDesc] = useState(product?.whereUsedSection?.description ?? "");
  const [appList, setAppList] = useState(product?.whereUsedSection?.applicationsList ?? []);
  const [appListInput, setAppListInput] = useState("");
  const [appImages, setAppImages] = useState(
    product?.whereUsedSection?.applicationImages ?? []
  );
  const [newAppLabel, setNewAppLabel] = useState("");
  const [newAppFile, setNewAppFile] = useState(null);

  // Section 3: AVAILABLE THICKNESSES & SIZES (1 image, 4:3 crop)
  const [thicknesses, setThicknesses] = useState(product?.specsSection?.thicknesses ?? []);
  const [defaultThickness, setDefaultThickness] = useState(
    product?.specsSection?.defaultThickness ?? ""
  );
  const [thicknessInput, setThicknessInput] = useState("");
  const [sizes, setSizes] = useState(product?.specsSection?.sizes ?? []);
  const [defaultSize, setDefaultSize] = useState(product?.specsSection?.defaultSize ?? "");
  const [sizeInput, setSizeInput] = useState("");
  const [thicknessImage, setThicknessImage] = useState(
    product?.specsSection?.imageUrl
      ? {
          url: product.specsSection.imageUrl,
          name: product.specsSection.imageFilename,
        }
      : null
  );

  // Section 4: MADE MORE BEAUTIFUL (max 4 images, 4:3 crop)
  const [decorTag, setDecorTag] = useState(
    product?.decorSection?.tag ?? "MADE MORE BEAUTIFUL"
  );
  const [decorTitle, setDecorTitle] = useState(product?.decorSection?.title ?? "");
  const [decorDesc, setDecorDesc] = useState(product?.decorSection?.description ?? "");
  const [decorItems, setDecorItems] = useState(product?.decorSection?.items ?? []);
  const [newDecorTitle, setNewDecorTitle] = useState("");
  const [newDecorSubtitle, setNewDecorSubtitle] = useState("");
  const [newDecorFile, setNewDecorFile] = useState(null);

  // Active crop modal state: { target: "application" | "decor", file, aspect, label }
  const [cropState, setCropState] = useState(null);

  const [error, setError] = useState("");
  const [busy, setBusy] = useState(null);

  const dirty =
    categoryId !== (product?.categoryId ?? "") ||
    productName !== (product?.productName ?? "") ||
    heroTag !== (product?.heroTag ?? "ENGINEERED WOOD PANEL") ||
    visible !== (product?.visible ?? true) ||
    whatEyebrow !== (product?.whatIsSection?.eyebrow ?? "") ||
    whatTitle !== (product?.whatIsSection?.title ?? "") ||
    JSON.stringify(paragraphs) !==
      JSON.stringify(
        product?.whatIsSection?.paragraphs?.length ? product.whatIsSection.paragraphs : [""]
      ) ||
    JSON.stringify(cards) !==
      JSON.stringify(
        product?.whatIsSection?.cards?.length
          ? product.whatIsSection.cards
          : [{ title: "", desc: "" }]
      ) ||
    whereTag !== (product?.whereUsedSection?.tag ?? "WHERE IS IT USED") ||
    whereTitle !== (product?.whereUsedSection?.title ?? "") ||
    whereDesc !== (product?.whereUsedSection?.description ?? "") ||
    JSON.stringify(appList) !==
      JSON.stringify(product?.whereUsedSection?.applicationsList ?? []) ||
    appImages.some((i) => !!i.file) ||
    JSON.stringify(appImages.map((i) => ({ id: i.id, label: i.label }))) !==
      JSON.stringify(
        (product?.whereUsedSection?.applicationImages ?? []).map((i) => ({
          id: i.id,
          label: i.label,
        }))
      ) ||
    JSON.stringify(thicknesses) !== JSON.stringify(product?.specsSection?.thicknesses ?? []) ||
    defaultThickness !== (product?.specsSection?.defaultThickness ?? "") ||
    JSON.stringify(sizes) !== JSON.stringify(product?.specsSection?.sizes ?? []) ||
    defaultSize !== (product?.specsSection?.defaultSize ?? "") ||
    !!thicknessImage?.file ||
    (isEdit && !!product?.specsSection?.imageUrl && !thicknessImage) ||
    decorTag !== (product?.decorSection?.tag ?? "MADE MORE BEAUTIFUL") ||
    decorTitle !== (product?.decorSection?.title ?? "") ||
    decorDesc !== (product?.decorSection?.description ?? "") ||
    decorItems.some((i) => !!i.file) ||
    JSON.stringify(decorItems.map((i) => ({ id: i.id, title: i.title, subtitle: i.subtitle }))) !==
      JSON.stringify(
        (product?.decorSection?.items ?? []).map((i) => ({
          id: i.id,
          title: i.title,
          subtitle: i.subtitle,
        }))
      );

  const canSaveDraft = !isEdit || dirty || product.status !== "Draft";
  const canPublish = !isEdit || dirty || product.status !== "Published";

  const { requestClose, guardDialog } = useUnsavedGuard(dirty, onClose, { escape: true });

  const handleCategoryChange = (id) => {
    const prevCat = categories.find((c) => c.id === categoryId);
    setCategoryId(id);
    const cat = categories.find((c) => c.id === id);
    if (!cat) return;

    const shortUpper = getShortCategoryName(cat.name);

    if (!isEdit && (!productName.trim() || productName === prevCat?.name)) {
      setProductName(cat.name);
    }

    if (!whatEyebrow.trim() || /^WHAT IS .+\?$/i.test(whatEyebrow.trim())) {
      setWhatEyebrow(`WHAT IS ${shortUpper}?`);
    }

    if (
      !whereTag.trim() ||
      whereTag.trim() === "WHERE IS IT USED" ||
      /^WHERE IS .+ USED\?$/i.test(whereTag.trim())
    ) {
      setWhereTag(`WHERE IS ${shortUpper} USED?`);
    }

    if (!isEdit) {
      setThicknesses(cat.thicknessOptions || []);
      setDefaultThickness(cat.thicknessOptions?.[0] || "");
      setSizes(cat.availableSizes || []);
      setDefaultSize(cat.availableSizes?.[0] || "");
    }
  };

  const syncFromCategory = () => {
    const cat = categories.find((c) => c.id === categoryId);
    if (!cat) return toast.info("Select a category first");
    setThicknesses(cat.thicknessOptions || []);
    setDefaultThickness(cat.thicknessOptions?.[0] || "");
    setSizes(cat.availableSizes || []);
    setDefaultSize(cat.availableSizes?.[0] || "");
    toast.success(`Loaded thicknesses & sizes from ${cat.name}`);
  };

  const addCustomSpec = (val, list, setList, clear) => {
    const clean = val.trim();
    if (!clean) return;
    if (!list.includes(clean)) setList([...list, clean]);
    clear("");
  };

  const validateAndCrop = (file, target, aspect, label) => {
    if (!file) return;
    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
      setError("Only PNG, JPG or WEBP images are allowed");
      return;
    }
    if (file.size > MAX_SIZE_MB * 1048576) {
      setError(`Image must be under ${MAX_SIZE_MB}MB`);
      return;
    }
    setError("");
    setCropState({ target, file, aspect, label });
  };

  const addApplicationImage = () => {
    if (appImages.length >= MAX_APP_IMAGES) {
      return setError(`Maximum ${MAX_APP_IMAGES} application images allowed`);
    }
    if (!newAppLabel.trim()) return setError("Application image label is required");
    if (!newAppFile) return setError("Please pick an application image");
    setError("");
    const previewUrl = URL.createObjectURL(newAppFile);
    blobUrlsRef.current.push(previewUrl);
    setAppImages([
      ...appImages,
      { label: newAppLabel.trim(), url: previewUrl, file: newAppFile },
    ]);
    setNewAppLabel("");
    setNewAppFile(null);
  };

  const addDecorItem = () => {
    if (decorItems.length >= MAX_DECOR_ITEMS) {
      return setError(`Maximum ${MAX_DECOR_ITEMS} decor items allowed`);
    }
    if (!newDecorTitle.trim()) return setError("Decor item title is required");
    if (!newDecorFile) return setError("Please pick a decor item image");
    setError("");
    const previewUrl = URL.createObjectURL(newDecorFile);
    blobUrlsRef.current.push(previewUrl);
    setDecorItems([
      ...decorItems,
      {
        title: newDecorTitle.trim(),
        subtitle: newDecorSubtitle.trim(),
        url: previewUrl,
        file: newDecorFile,
      },
    ]);
    setNewDecorTitle("");
    setNewDecorSubtitle("");
    setNewDecorFile(null);
  };

  const save = async (status) => {
    if (!categoryId) return setError("Please select a category");
    if (!productName.trim()) return setError("Product name is required");
    if (appImages.length > MAX_APP_IMAGES) {
      return setError(`Maximum ${MAX_APP_IMAGES} application images allowed`);
    }
    if (decorItems.length > MAX_DECOR_ITEMS) {
      return setError(`Maximum ${MAX_DECOR_ITEMS} decor items allowed`);
    }

    setBusy(status);
    setError("");
    try {
      const payload = {
        categoryId,
        productName: productName.trim(),
        heroTag: heroTag.trim(),
        status,
        visible,
        whatIsSection: {
          eyebrow: whatEyebrow.trim(),
          title: whatTitle.trim(),
          paragraphs: paragraphs.map((p) => p.trim()).filter(Boolean),
          cards: cards
            .filter((c) => c.title.trim())
            .map((c) => ({ title: c.title.trim(), desc: c.desc.trim() })),
        },
        whereUsedSection: {
          tag: whereTag.trim(),
          title: whereTitle.trim(),
          description: whereDesc.trim(),
          applicationsList: appList,
          applicationImages: appImages,
        },
        specsSection: {
          thicknesses,
          defaultThickness,
          sizes,
          defaultSize,
          file: thicknessImage?.file ?? null,
          removeImage: isEdit && !!product?.specsSection?.imageUrl && !thicknessImage,
        },
        decorSection: {
          tag: decorTag.trim(),
          title: decorTitle.trim(),
          description: decorDesc.trim(),
          items: decorItems,
        },
      };

      if (isEdit) await updateProduct(product.id, payload);
      else await createProduct(payload);

      toast.success(
        isEdit
          ? "Product updated"
          : status === "Published"
          ? "Product published"
          : "Product draft saved"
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

  const selectedCategory = categories.find((c) => c.id === categoryId);
  const allThicknessChoices = Array.from(
    new Set([...PRESET_THICKNESS, ...(selectedCategory?.thicknessOptions || []), ...thicknesses])
  );
  const allSizeChoices = Array.from(
    new Set([...PRESET_SIZES, ...(selectedCategory?.availableSizes || []), ...sizes])
  );

  return (
    <>
      <DrawerPortal>
        <>
          <div onClick={requestClose} className="fixed inset-x-0 top-0 z-[60] h-dvh bg-black/40" />
          <aside className="fixed right-0 top-0 z-[70] flex h-dvh w-full max-w-[680px] flex-col bg-[#faf8f4] shadow-2xl">
            <div className="flex shrink-0 items-start justify-between bg-brand-dark px-4 py-4 text-white sm:px-5">
              <div className="min-w-0">
                <h2 className="truncate text-base font-semibold">
                  {isEdit ? "Edit Product Template" : "Add Product Template"}
                </h2>
                <p className="mt-1 truncate text-[11px] text-white/60">
                  Link a category & configure the 4 customer-panel sections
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

            <div className="flex-1 overflow-y-auto px-3.5 pb-8 pt-4 sm:px-5">
              {error && (
                <div className="mb-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-600">
                  {error}
                </div>
              )}

              {/* Category & Product Setup */}
              <div className="space-y-3 rounded-xl border border-line bg-white p-3.5 sm:p-4">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <Label required>Category</Label>
                    <div className="relative">
                      <select
                        value={categoryId}
                        onChange={(e) => handleCategoryChange(e.target.value)}
                        className={`${inputCls} appearance-none pr-8`}
                      >
                        <option value="">Select category</option>
                        {categories.map((c) => {
                          const isUsed =
                            usedCategoryIds.includes(c.id) &&
                            c.id !== product?.categoryId;
                          return (
                            <option key={c.id} value={c.id} disabled={isUsed}>
                              {c.name}
                              {isUsed ? " (Already added)" : ""}
                            </option>
                          );
                        })}
                      </select>
                      <ChevronDown
                        size={14}
                        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
                      />
                    </div>
                  </div>
                  <div>
                    <Label required>Product Name</Label>
                    <input
                      value={productName}
                      onChange={(e) => setProductName(e.target.value)}
                      placeholder="e.g. MDF Boards"
                      className={inputCls}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-2">
                  <div>
                    <Label>Hero Eyebrow Tag</Label>
                    <input
                      value={heroTag}
                      onChange={(e) => setHeroTag(e.target.value)}
                      placeholder="e.g. ENGINEERED WOOD PANEL"
                      className={inputCls}
                    />
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-line bg-surface px-3 py-2.5 sm:mt-4">
                    <span className="text-xs font-medium text-[#222]">Visible on Website</span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={visible}
                      onClick={() => setVisible(!visible)}
                      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
                        visible ? "bg-brand" : "bg-gray-300"
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
                          visible ? "left-[22px]" : "left-0.5"
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>

              {/* SECTION 1: WHAT IS...? */}
              <Section
                no={1}
                title={
                  selectedCategory
                    ? `What Is ${selectedCategory.name}?`
                    : "What Is ...?"
                }
                subtitle="Overview heading, paragraphs & 4 feature cards"
              >
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <Label>Eyebrow Label</Label>
                    <input
                      value={whatEyebrow}
                      onChange={(e) => setWhatEyebrow(e.target.value)}
                      placeholder="e.g. WHAT IS MDF?"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <Label>Section Title</Label>
                    <input
                      value={whatTitle}
                      onChange={(e) => setWhatTitle(e.target.value)}
                      placeholder="e.g. Engineered Density. Smooth Perfection."
                      className={inputCls}
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-1 flex items-center justify-between">
                    <Label>Paragraphs</Label>
                    <button
                      type="button"
                      onClick={() => setParagraphs([...paragraphs, ""])}
                      className="text-[11px] font-semibold text-brand hover:underline"
                    >
                      + Add Paragraph
                    </button>
                  </div>
                  <div className="space-y-2">
                    {paragraphs.map((p, i) => (
                      <div key={i} className="flex gap-2">
                        <textarea
                          value={p}
                          onChange={(e) => {
                            const next = [...paragraphs];
                            next[i] = e.target.value;
                            setParagraphs(next);
                          }}
                          rows={2}
                          placeholder={`Paragraph ${i + 1}`}
                          className="min-w-0 w-full resize-none rounded-md border border-line bg-surface p-2.5 text-xs outline-none focus:border-brand"
                        />
                        {paragraphs.length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              setParagraphs(paragraphs.filter((_, idx) => idx !== i))
                            }
                            className="h-9 shrink-0 self-start rounded-md border border-red-200 px-2 text-red-500 hover:bg-red-50"
                          >
                            <Trash2 size={13} />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="mb-1 flex items-center justify-between">
                    <Label>Feature Cards (01, 02, 03, 04)</Label>
                    <button
                      type="button"
                      onClick={() => setCards([...cards, { title: "", desc: "" }])}
                      className="text-[11px] font-semibold text-brand hover:underline"
                    >
                      + Add Card
                    </button>
                  </div>
                  <div className="space-y-2">
                    {cards.map((c, i) => (
                      <div
                        key={i}
                        className="grid grid-cols-1 gap-2 rounded-lg border border-line bg-surface p-2.5 sm:grid-cols-[1fr_1.4fr_auto]"
                      >
                        <input
                          value={c.title}
                          onChange={(e) => {
                            const next = [...cards];
                            next[i] = { ...next[i], title: e.target.value };
                            setCards(next);
                          }}
                          placeholder={`0${i + 1} Card title`}
                          className="h-9 min-w-0 rounded-md border border-line bg-white px-2.5 text-xs outline-none focus:border-brand"
                        />
                        <input
                          value={c.desc}
                          onChange={(e) => {
                            const next = [...cards];
                            next[i] = { ...next[i], desc: e.target.value };
                            setCards(next);
                          }}
                          placeholder="Short description"
                          className="h-9 min-w-0 rounded-md border border-line bg-white px-2.5 text-xs outline-none focus:border-brand"
                        />
                        <button
                          type="button"
                          onClick={() => setCards(cards.filter((_, idx) => idx !== i))}
                          className="flex h-9 items-center justify-center rounded-md border border-red-200 bg-white px-2.5 text-red-500 hover:bg-red-50"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </Section>

              {/* SECTION 2: WHERE IS IT USED? */}
              <Section
                no={2}
                title={
                  selectedCategory
                    ? `Where Is It Used? — ${selectedCategory.name}`
                    : "Where Is It Used?"
                }
                subtitle={`Applications list & space showcase images (Max ${MAX_APP_IMAGES} images, 4:5 crop)`}
              >
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <Label>Section Tag</Label>
                    <input
                      value={whereTag}
                      onChange={(e) => setWhereTag(e.target.value)}
                      placeholder="e.g. WHERE IS MDF USED?"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <Label>Section Title</Label>
                    <input
                      value={whereTitle}
                      onChange={(e) => setWhereTitle(e.target.value)}
                      placeholder="e.g. Built for Every Space"
                      className={inputCls}
                    />
                  </div>
                </div>

                <div>
                  <Label>Description</Label>
                  <textarea
                    value={whereDesc}
                    onChange={(e) => setWhereDesc(e.target.value)}
                    rows={2}
                    placeholder="Describe where this board is commonly used..."
                    className="w-full resize-none rounded-md border border-line bg-surface p-2.5 text-xs outline-none focus:border-brand"
                  />
                </div>

                <div>
                  <Label>Applications Bullet List</Label>
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <input
                      value={appListInput}
                      onChange={(e) => setAppListInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          if (appListInput.trim()) {
                            setAppList([...appList, appListInput.trim()]);
                            setAppListInput("");
                          }
                        }
                      }}
                      placeholder="e.g. Modular Kitchens & Wardrobes"
                      className={inputCls}
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (appListInput.trim()) {
                          setAppList([...appList, appListInput.trim()]);
                          setAppListInput("");
                        }
                      }}
                      className="flex h-10 shrink-0 items-center justify-center gap-1 rounded-md bg-brand px-4 text-xs font-semibold text-white"
                    >
                      <Plus size={13} /> Add
                    </button>
                  </div>
                  {appList.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {appList.map((item, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-2.5 py-1 text-[11px]"
                        >
                          {item}
                          <button
                            type="button"
                            onClick={() => setAppList(appList.filter((_, idx) => idx !== i))}
                            className="text-red-500"
                          >
                            <X size={11} />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <div className="mb-1 flex items-center justify-between">
                    <Label>Application Image Cards (Crop 4:5)</Label>
                    <span className="text-[10px] font-medium text-[#00000080]">
                      {appImages.length}/{MAX_APP_IMAGES} added
                    </span>
                  </div>

                  {appImages.length < MAX_APP_IMAGES ? (
                    <div className="grid grid-cols-1 gap-2 rounded-lg border border-dashed border-brand/50 bg-surface p-3 sm:grid-cols-[1fr_auto_auto]">
                      <input
                        value={newAppLabel}
                        onChange={(e) => setNewAppLabel(e.target.value)}
                        placeholder="Image label (e.g. Wardrobes)"
                        className="h-9 min-w-0 rounded-md border border-line bg-white px-2.5 text-xs outline-none focus:border-brand"
                      />
                      <label className="flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-md border border-line bg-white px-3 text-xs text-[#444] hover:bg-cream">
                        <UploadCloud size={14} className="shrink-0 text-brand" />
                        <span className="max-w-[140px] truncate">
                          {newAppFile ? newAppFile.name : "Choose image (4:5)"}
                        </span>
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/webp"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            e.target.value = "";
                            validateAndCrop(f, "application", 4 / 5, "4:5");
                          }}
                          className="hidden"
                        />
                      </label>
                      <button
                        type="button"
                        onClick={addApplicationImage}
                        className="flex h-9 items-center justify-center gap-1 rounded-md bg-brand px-4 text-xs font-semibold text-white"
                      >
                        <Plus size={13} /> Add
                      </button>
                    </div>
                  ) : (
                    <p className="rounded-md border border-dashed border-brand/40 bg-orange-50 py-2.5 text-center text-[11px] font-medium text-brand">
                      Maximum {MAX_APP_IMAGES} application images reached. Remove one to add another.
                    </p>
                  )}

                  {appImages.length > 0 && (
                    <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {appImages.map((item, i) => (
                        <div key={i} className="overflow-hidden rounded-lg border border-line bg-white">
                          <div className="relative aspect-[4/5] bg-[#efe9e2]">
                            <img
                              src={item.url}
                              alt={item.label}
                              className="h-full w-full object-cover"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                setAppImages(appImages.filter((_, idx) => idx !== i))
                              }
                              className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-white"
                            >
                              <X size={11} />
                            </button>
                          </div>
                          <input
                            value={item.label}
                            onChange={(e) => {
                              const next = [...appImages];
                              next[i] = { ...next[i], label: e.target.value };
                              setAppImages(next);
                            }}
                            className="w-full border-t border-line px-2 py-1.5 text-[11px] outline-none"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </Section>

              {/* SECTION 3: AVAILABLE THICKNESSES & SIZES */}
              <Section
                no={3}
                title="Available Thicknesses & Sizes"
                subtitle="Specs & single showcase image (4:3 crop)"
              >
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={syncFromCategory}
                    className="w-full rounded-md border border-brand/40 bg-orange-50 px-3 py-1.5 text-[11px] font-medium text-brand hover:bg-orange-100 sm:w-auto"
                  >
                    Load Options from Selected Category
                  </button>
                </div>

                <div>
                  <Label>Thickness Options</Label>
                  <div className="flex flex-wrap gap-1.5">
                    {allThicknessChoices.map((t) => {
                      const on = thicknesses.includes(t);
                      return (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setThicknesses((a) => toggleIn(a, t))}
                          className={`flex h-8 items-center gap-1 rounded-md border px-2.5 text-[11px] font-medium ${
                            on
                              ? "border-brand bg-brand text-white"
                              : "border-line bg-surface text-[#444]"
                          }`}
                        >
                          {on && <Check size={12} />} {t}
                        </button>
                      );
                    })}
                  </div>
                  <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                    <input
                      value={thicknessInput}
                      onChange={(e) => setThicknessInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addCustomSpec(
                            thicknessInput,
                            thicknesses,
                            setThicknesses,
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
                        addCustomSpec(
                          thicknessInput,
                          thicknesses,
                          setThicknesses,
                          setThicknessInput
                        )
                      }
                      className="h-10 shrink-0 rounded-md border border-line bg-surface px-4 text-xs font-medium text-[#222] hover:bg-cream"
                    >
                      Add
                    </button>
                  </div>
                  {thicknesses.length > 0 && (
                    <div className="mt-2">
                      <select
                        value={defaultThickness}
                        onChange={(e) => setDefaultThickness(e.target.value)}
                        className="h-9 w-full rounded-md border border-line bg-surface px-3 text-[11px] outline-none sm:w-auto"
                      >
                        <option value="">Default thickness (optional)</option>
                        {thicknesses.map((t) => (
                          <option key={t} value={t}>
                            Default: {t}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>

                <div>
                  <Label>Available Sizes</Label>
                  <div className="flex flex-wrap gap-1.5">
                    {allSizeChoices.map((s) => {
                      const on = sizes.includes(s);
                      return (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setSizes((a) => toggleIn(a, s))}
                          className={`flex h-8 items-center gap-1 rounded-md border px-2.5 text-[11px] font-medium ${
                            on
                              ? "border-brand bg-brand text-white"
                              : "border-line bg-surface text-[#444]"
                          }`}
                        >
                          {on && <Check size={12} />} {s}
                        </button>
                      );
                    })}
                  </div>
                  <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                    <input
                      value={sizeInput}
                      onChange={(e) => setSizeInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addCustomSpec(sizeInput, sizes, setSizes, setSizeInput);
                        }
                      }}
                      placeholder="Custom size (e.g. 9ft x 4ft)"
                      className={inputCls}
                    />
                    <button
                      type="button"
                      onClick={() => addCustomSpec(sizeInput, sizes, setSizes, setSizeInput)}
                      className="h-10 shrink-0 rounded-md border border-line bg-surface px-4 text-xs font-medium text-[#222] hover:bg-cream"
                    >
                      Add
                    </button>
                  </div>
                  {sizes.length > 0 && (
                    <div className="mt-2">
                      <select
                        value={defaultSize}
                        onChange={(e) => setDefaultSize(e.target.value)}
                        className="h-9 w-full rounded-md border border-line bg-surface px-3 text-[11px] outline-none sm:w-auto"
                      >
                        <option value="">Default size (optional)</option>
                        {sizes.map((s) => (
                          <option key={s} value={s}>
                            Default: {s}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>

                <div>
                  <Label>Thickness Showcase Image (Only 1 image)</Label>
                  <ImageSlot
                    value={thicknessImage}
                    onChange={setThicknessImage}
                    title="Upload Thickness Showcase Image"
                    hint="PNG, JPG or WEBP up to 10MB"
                    allowWebp
                    cropAspect={4 / 3}
                    cropLabel="4:3"
                  />
                </div>
              </Section>

              {/* SECTION 4: MADE MORE BEAUTIFUL */}
              <Section
                no={4}
                title="Made More Beautiful"
                subtitle={`Decor surface cards for this board (Max ${MAX_DECOR_ITEMS} images, 4:3 crop)`}
              >
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <Label>Section Tag</Label>
                    <input
                      value={decorTag}
                      onChange={(e) => setDecorTag(e.target.value)}
                      placeholder="e.g. MADE MORE BEAUTIFUL"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <Label>Section Title</Label>
                    <input
                      value={decorTitle}
                      onChange={(e) => setDecorTitle(e.target.value)}
                      placeholder="e.g. Decor Surfaces Available"
                      className={inputCls}
                    />
                  </div>
                </div>

                <div>
                  <Label>Description</Label>
                  <textarea
                    value={decorDesc}
                    onChange={(e) => setDecorDesc(e.target.value)}
                    rows={2}
                    placeholder="Short intro about decor surfaces..."
                    className="w-full resize-none rounded-md border border-line bg-surface p-2.5 text-xs outline-none focus:border-brand"
                  />
                </div>

                <div>
                  <div className="mb-1 flex items-center justify-between">
                    <Label>Decor Surface Items (Crop 4:3)</Label>
                    <span className="text-[10px] font-medium text-[#00000080]">
                      {decorItems.length}/{MAX_DECOR_ITEMS} added
                    </span>
                  </div>

                  {decorItems.length < MAX_DECOR_ITEMS ? (
                    <div className="space-y-2 rounded-lg border border-dashed border-brand/50 bg-surface p-3">
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        <input
                          value={newDecorTitle}
                          onChange={(e) => setNewDecorTitle(e.target.value)}
                          placeholder="Title (e.g. Matte Woodgrain)"
                          className="h-9 min-w-0 rounded-md border border-line bg-white px-2.5 text-xs outline-none focus:border-brand"
                        />
                        <input
                          value={newDecorSubtitle}
                          onChange={(e) => setNewDecorSubtitle(e.target.value)}
                          placeholder="Subtitle (e.g. Natural tactile finish)"
                          className="h-9 min-w-0 rounded-md border border-line bg-white px-2.5 text-xs outline-none focus:border-brand"
                        />
                      </div>
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                        <label className="flex h-9 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-md border border-line bg-white px-3 text-xs text-[#444] hover:bg-cream">
                          <UploadCloud size={14} className="shrink-0 text-brand" />
                          <span className="max-w-[200px] truncate">
                            {newDecorFile ? newDecorFile.name : "Choose decor image (4:3)"}
                          </span>
                          <input
                            type="file"
                            accept="image/png,image/jpeg,image/webp"
                            onChange={(e) => {
                              const f = e.target.files?.[0];
                              e.target.value = "";
                              validateAndCrop(f, "decor", 4 / 3, "4:3");
                            }}
                            className="hidden"
                          />
                        </label>
                        <button
                          type="button"
                          onClick={addDecorItem}
                          className="flex h-9 items-center justify-center gap-1 rounded-md bg-brand px-4 text-xs font-semibold text-white"
                        >
                          <Plus size={13} /> Add Item
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="rounded-md border border-dashed border-brand/40 bg-orange-50 py-2.5 text-center text-[11px] font-medium text-brand">
                      Maximum {MAX_DECOR_ITEMS} decor items reached. Remove one to add another.
                    </p>
                  )}

                  {decorItems.length > 0 && (
                    <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {decorItems.map((item, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-2.5 rounded-lg border border-line bg-white p-2"
                        >
                          <img
                            src={item.url}
                            alt={item.title}
                            className="h-14 w-14 shrink-0 rounded-md bg-[#efe9e2] object-cover"
                          />
                          <div className="min-w-0 flex-1 space-y-1">
                            <input
                              value={item.title}
                              onChange={(e) => {
                                const next = [...decorItems];
                                next[i] = { ...next[i], title: e.target.value };
                                setDecorItems(next);
                              }}
                              className="w-full rounded border border-line px-2 py-1 text-[11px] font-semibold outline-none"
                            />
                            <input
                              value={item.subtitle}
                              onChange={(e) => {
                                const next = [...decorItems];
                                next[i] = { ...next[i], subtitle: e.target.value };
                                setDecorItems(next);
                              }}
                              className="w-full rounded border border-line px-2 py-1 text-[10px] text-[#00000099] outline-none"
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setDecorItems(decorItems.filter((_, idx) => idx !== i))
                            }
                            className="shrink-0 rounded p-1.5 text-red-500 hover:bg-red-50"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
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

          {cropState && (
            <ImageCropModal
              file={cropState.file}
              aspect={cropState.aspect}
              label={cropState.label}
              onConfirm={(croppedFile) => {
                if (cropState.target === "application") {
                  setNewAppFile(croppedFile);
                } else if (cropState.target === "decor") {
                  setNewDecorFile(croppedFile);
                }
                setCropState(null);
              }}
              onCancel={() => setCropState(null)}
            />
          )}

          {guardDialog}
        </>
      </DrawerPortal>
    </>
  );
}