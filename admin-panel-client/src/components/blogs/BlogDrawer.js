"use client";
import React, { useState, useEffect } from "react";
import { X, Loader2, ChevronDown, Eye } from "lucide-react";
import { toast } from "react-toastify";
import ImageUpload from "@/components/common/ImageUpload";
import BlockEditor from "@/components/blogs/BlockEditor";
import { useDirty, useUnsavedGuard } from "@/components/common/UnsavedChangesGuard";
import { createBlog, updateBlog } from "@/services/blogService";
import { getCategoryDropdown } from "@/services/categoryService";
import { newBlock, fromApiBlock, hasContent, serializeBlock } from "@/utils/blogBlocks";
import { slugify } from "@/utils/slugify";
import { getErrorMessage } from "@/utils/apiError";
import BlogPreview from "@/components/blogs/BlogPreview";
import DrawerPortal from "@/components/common/DrawerPortal";

const SectionLabel = ({ children }) => (
  <p className="mb-3 mt-6 text-[10px] font-semibold uppercase tracking-widest text-brand">
    {children}
  </p>
);

const Field = ({ label, children }) => (
  <div className="mt-3.5">
    <label className="mb-1.5 block text-xs font-semibold text-[#222]">{label}</label>
    {children}
  </div>
);

const inputCls =
  "h-10 w-full rounded-md border border-line px-3 text-xs outline-none focus:border-brand";

export default function BlogDrawer({ blog, onClose, onSaved }) {
  const isEdit = !!blog;
  const [title, setTitle] = useState(blog?.title ?? "");
  const [category, setCategory] = useState(blog?.categoryId ?? "");
  const [categories, setCategories] = useState([]);
  const [tagsInput, setTagsInput] = useState((blog?.tags ?? []).join(", "));
  const [blocks, setBlocks] = useState(() =>
    blog?.content?.length ? blog.content.map(fromApiBlock) : [newBlock("text")]
  );
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(null); // null | "Draft" | "Published"

  const [showPreview, setShowPreview] = useState(false);
  const [heroFile, setHeroFile] = useState(null);
  const [heroPreviewUrl, setHeroPreviewUrl] = useState("");

  useEffect(() => {
    getCategoryDropdown(true)
      .then(setCategories)
      .catch(() => {});
  }, []);

  // File select / remove handler
  const handleHeroFile = (file) => {
    setHeroFile(file || null);

    if (!file) {
      setHeroPreviewUrl("");
      return;
    }

    const url = URL.createObjectURL(file);
    setHeroPreviewUrl(url);
  };

  // Preview URL cleanup
  useEffect(() => {
    return () => {
      if (heroPreviewUrl) {
        URL.revokeObjectURL(heroPreviewUrl);
      }
    };
  }, [heroPreviewUrl]);

  // unsaved changes guard (veliya click / X / Esc / browser refresh)
  const dirty = useDirty({ title, category, tagsInput, blocks, heroFile });
  const { requestClose, guardDialog } = useUnsavedGuard(dirty, onClose, { escape: true });

  const canSaveDraft = !isEdit || dirty || blog.status !== "Draft";
  const canPublish = !isEdit || dirty || blog.status !== "Published";

  const categoryName =
    categories.find((c) => c.id === category)?.name || blog?.category || "";

  // editor state (blocks) -> BlogPreview expect pannura shape
  const buildPreviewData = () => ({
    title: title.trim() || "Untitled blog",
    category: categoryName,
    tags: tagsInput.split(",").map((t) => t.trim()).filter(Boolean),
    author: "",
    image: blog?.image || "",
    status: "Draft",
    readMinutes: 1,
    date: blog?.date || new Date().toISOString(),
    content: blocks.map(serializeBlock).filter(Boolean),
  });

  // edit la existing slug maaradhu. new blog la preview mattum, real slug backend generate pannum
  const slugPreview = isEdit ? blog.slug : slugify(title);

  const save = async (status) => {
    if (!title.trim()) return setError("Blog title is required");
    if (!category) return setError("Please select a category");

    if (status === "Published") {
      if (!blocks.some(hasContent)) return setError("Add at least one content block to publish");
      if (!heroFile && !blog?.image) return setError("Hero image is required to publish");
    }

    setBusy(status);
    setError("");
    try {
      const payload = {
        title: title.trim(),
        category,
        tags: tagsInput.split(",").map((t) => t.trim()).filter(Boolean),
        status,
        blocks,
        heroFile,
      };
      if (isEdit) await updateBlog(blog.id, payload);
      else await createBlog(payload);

      toast.success(
        isEdit ? "Blog updated" : status === "Published" ? "Blog published" : "Draft saved"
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

  return (
    <>
      <DrawerPortal>
        <>
          <div onClick={requestClose} className="fixed inset-x-0 top-0 z-[60] h-dvh bg-black/40" />
          <aside className="fixed right-0 top-0 z-[70] flex h-dvh w-full max-w-[560px] flex-col bg-white shadow-2xl">
            <div className="flex h-[64px] shrink-0 items-center justify-between bg-brand-brown px-5 text-white">
              <h2 className="text-[15px] font-semibold">Blog Editor</h2>
              <button onClick={requestClose} aria-label="Close">
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 pb-6">
              {error && (
                <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-600">
                  {error}
                </div>
              )}

              <SectionLabel>Blog Information</SectionLabel>

              <Field label="Blog Title">
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter blog title..."
                  className={inputCls}
                />
              </Field>

              <Field label="Category">
                <div className="relative">
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className={`${inputCls} appearance-none pr-8`}
                  >
                    <option value="">Select category</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={14}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
                  />
                </div>
              </Field>

              <Field label="Tags (comma separated)">
                <input
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  placeholder="laminate, plywood, design"
                  className={inputCls}
                />
              </Field>

              <Field label="Slug URL">
                <input
                  value={`/blog/${slugPreview || "your-blog-title"}`}
                  readOnly
                  className={`${inputCls} cursor-not-allowed bg-surface text-[#00000099]`}
                />
              </Field>

              <SectionLabel>Hero Image</SectionLabel>
              <ImageUpload
  initialUrl={blog?.image ?? ""}
  title="Upload Hero Image"
  hint="PNG, JPG or WEBP up to 10MB"
  height="h-[120px]"
  allowWebp
  cropAspect={16 / 9}
  cropLabel="16:9"
  onFile={handleHeroFile}
/>

              <SectionLabel>Blog Content</SectionLabel>
              <BlockEditor blocks={blocks} onChange={setBlocks} />
            </div>

            <div className="flex gap-3 border-t border-line bg-white px-5 py-4">
              <button
                type="button"
                onClick={() => setShowPreview(true)}
                disabled={!!busy}
                aria-label="Preview blog"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-line bg-white text-[#444] hover:bg-surface disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Eye size={16} />
              </button>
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
                className="flex h-11 flex-1 items-center justify-center gap-2 rounded-md bg-brand-brown text-xs font-semibold text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {busy === "Published" && <Loader2 size={14} className="animate-spin" />}
                {isEdit ? "Update Blog" : "Add Blog"}
              </button>
            </div>
          </aside>

          {showPreview && (
            <BlogPreview
              blog={buildPreviewData()}
              heroPreview={heroPreviewUrl}
              onClose={() => setShowPreview(false)}
            />
          )}

          {guardDialog}
        </>
      </DrawerPortal>
    </>
  );
}