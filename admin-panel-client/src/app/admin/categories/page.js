"use client";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  Plus,
  Tags,
  CheckCircle2,
  FileText,
  Search,
  RotateCcw,
  LayoutGrid,
  List,
  ChevronDown,
} from "lucide-react";
import ConfirmDialog from "@/components/common/ConfirmDialog";
import Pagination from "@/components/inquiries/Pagination";
import CategoryCard from "@/components/category/CategoryCard";
import CategoryDrawer from "@/components/category/CategoryDrawer";
import CategoryPreview from "@/components/category/CategoryPreview";
import usePagedList from "@/hooks/usePagedList";
import { getCategories, deleteCategory } from "@/services/categoryService";
import { getErrorMessage } from "@/utils/apiError";

const LIMIT = 8;

export default function CategoriesPage() {
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [view, setView] = useState("grid");

  const [drawer, setDrawer] = useState(null);
  const [preview, setPreview] = useState(null);
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => {
      if (searchInput !== search) {
        setPage(1);
        setSearch(searchInput);
      }
    }, 400);
    return () => clearTimeout(t);
  }, [searchInput, search]);

  const { data, total, stats, loading, error, reload } = usePagedList(getCategories, {
    page,
    limit: LIMIT,
    search,
    status,
  });

  const handleReset = () => {
    setPage(1);
    setSearchInput("");
    setSearch("");
    setStatus("all");
  };

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      await deleteCategory(toDelete.id);
      toast.success("Category deleted");
      setToDelete(null);
      if (data.length === 1 && page > 1) setPage(page - 1);
      else reload();
    } catch (err) {
      toast.error(getErrorMessage(err));
      setToDelete(null);
    } finally {
      setDeleting(false);
    }
  };

  const statCards = [
    { label: "Total Categories", value: stats?.total ?? 0, icon: Tags },
    { label: "Published", value: stats?.published ?? 0, icon: CheckCircle2 },
    { label: "Drafts", value: stats?.drafts ?? 0, icon: FileText },
  ];

  const isFiltered = searchInput.trim() !== "" || status !== "all";
  const gridCls =
    view === "grid"
      ? "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      : "flex flex-col gap-3";

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-[#222] sm:text-2xl">Categories</h2>
          <p className="mt-1 text-[11px] text-[#00000099] sm:text-xs">
            Manage product categories shared across Products, Blog & Gallery.
          </p>
        </div>
        <button
          onClick={() => setDrawer({ category: null })}
          className="flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-brand px-5 text-xs font-semibold text-white hover:opacity-90 sm:w-auto"
        >
          <Plus size={14} /> Add New Category
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {statCards.map(({ label, value, icon: Icon }) => (
          <div key={label} className="flex items-center gap-3 rounded-xl border border-line bg-white p-3.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-orange-500">
              <Icon size={16} />
            </span>
            <div>
              <p className="text-[10px] text-[#00000099]">{label}</p>
              <p className="text-xl font-semibold leading-tight text-[#222]">{value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-line bg-white p-3 sm:p-4">
        <div className="flex h-9 w-full items-center gap-2 rounded-md border border-line bg-surface px-3 sm:w-[240px]">
          <Search size={13} className="shrink-0 text-[#00000066]" />
          <input
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search category..."
            className="min-w-0 flex-1 bg-transparent text-[11px] outline-none"
          />
        </div>

        <div className="relative min-w-[130px] flex-1 sm:flex-none">
          <select
            value={status}
            onChange={(e) => {
              setPage(1);
              setStatus(e.target.value);
            }}
            className="h-9 w-full appearance-none rounded-md border border-line bg-white pl-3 pr-7 text-[11px] text-[#444] outline-none focus:border-brand"
          >
            <option value="all">All Status</option>
            <option value="Published">Published</option>
            <option value="Draft">Draft</option>
          </select>
          <ChevronDown
            size={12}
            className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2"
          />
        </div>

        <div className="flex w-full items-center justify-end gap-2 sm:ml-auto sm:w-auto">
          <button
            onClick={handleReset}
            disabled={!isFiltered}
            className="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-md border border-line bg-surface px-3 text-[11px] text-[#444] hover:bg-cream disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
          >
            <RotateCcw size={12} /> Reset
          </button>

          <div className="flex overflow-hidden rounded-md border border-line">
            {[
              { id: "grid", icon: LayoutGrid },
              { id: "list", icon: List },
            ].map(({ id, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setView(id)}
                aria-label={`${id} view`}
                className={`flex h-9 w-9 items-center justify-center ${
                  view === id ? "bg-surface text-brand-dark" : "bg-white text-[#00000066]"
                }`}
              >
                <Icon size={14} />
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className={gridCls}>
        {loading &&
          Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className={`animate-pulse rounded-xl bg-[#efe9e2] ${
                view === "grid" ? "h-[280px]" : "h-[130px]"
              }`}
            />
          ))}

        {!loading &&
          !error &&
          data.map((cat, idx) => (
            <CategoryCard
              key={cat.id}
              category={cat}
              index={(page - 1) * LIMIT + idx}
              view={view}
              onEdit={() => setDrawer({ category: cat })}
              onDelete={() => setToDelete(cat)}
              onPreview={() => setPreview(cat)}
            />
          ))}
      </div>

      {error && (
        <p className="py-10 text-center text-sm text-[#00000099]">
          Unable to load categories.{" "}
          <button onClick={reload} className="font-medium text-brand hover:underline">
            Retry
          </button>
        </p>
      )}

      {!loading && !error && data.length === 0 && (
        <p className="py-10 text-center text-sm text-[#00000099]">No categories found.</p>
      )}

      <Pagination page={page} totalPages={Math.max(1, Math.ceil(total / LIMIT))} onChange={setPage} />

      {drawer && (
        <CategoryDrawer
          key={drawer.category?.id ?? "new"}
          category={drawer.category}
          onClose={() => setDrawer(null)}
          onSaved={reload}
        />
      )}

      {preview && (
        <CategoryPreview
          category={preview}
          onClose={() => setPreview(null)}
          onEdit={() => {
            setDrawer({ category: preview });
            setPreview(null);
          }}
        />
      )}

      {toDelete && (
        <ConfirmDialog
          title="Delete category?"
          message={`"${toDelete.name}" will be permanently deleted. This action cannot be undone.`}
          busy={deleting}
          onConfirm={confirmDelete}
          onCancel={() => setToDelete(null)}
        />
      )}
    </div>
  );
}