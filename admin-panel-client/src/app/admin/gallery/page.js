"use client";
import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { Image as ImageIcon, Eye, LayoutGrid, PlusCircle } from "lucide-react";
import SearchBar from "@/components/common/SearchBar";
import StatGrid from "@/components/common/StatGrid";
import AddCard from "@/components/common/AddCard";
import ConfirmDialog from "@/components/common/ConfirmDialog";
import Pagination from "@/components/inquiries/Pagination";
import GalleryCard from "@/components/gallery/GalleryCard";
import GalleryModal from "@/components/gallery/GalleryModal";
import ImagePreview from "@/components/gallery/ImagePreview";
import { getGallery, deleteGallery } from "@/services/galleryService";
import { getCategoryDropdown } from "@/services/categoryService";
import { getErrorMessage } from "@/utils/apiError";

const LIMIT = 5; // page 1 la Add card sethu 9 = 3x3

const STATUS_OPTIONS = [
  { value: "all", label: "All status" },
  { value: "Active", label: "Active" },
  { value: "Inactive", label: "Hidden" },
];

export default function GalleryPage() {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("all");
  const [search, setSearch] = useState("");

  const [categoryOptions, setCategoryOptions] = useState([]);
  const [modal, setModal] = useState(null); // { image: null } = add, { image: obj } = edit
  const [preview, setPreview] = useState(null);
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    getCategoryDropdown(true)
      .then(setCategoryOptions)
      .catch(() => {});
  }, []);

  const { data, total, stats, loading, error, reload } = usePagedListWithExtra(getGallery, {
    page,
    limit: LIMIT,
    search,
    status,
  });

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      await deleteGallery(toDelete.id);
      toast.success("Image deleted");
      setToDelete(null);
      if (data.length === 1 && page > 1) setPage(page - 1);
      else reload();
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setDeleting(false);
    }
  };

  const cards = [
    { label: "Total Images", value: stats?.total, icon: ImageIcon },
    { label: "Active Images", value: stats?.active, icon: Eye },
    { label: "Categories", value: stats?.categories, icon: LayoutGrid },
    { label: "Recently Added", value: stats?.recent, icon: PlusCircle },
  ];

  return (
    <div className="space-y-4">
      <SearchBar
        onSearch={(v) => {
          setPage(1);
          setSearch(v);
        }}
      />

      <StatGrid
        cards={cards}
        options={STATUS_OPTIONS}
        status={status}
        onStatusChange={(v) => {
          setPage(1);
          setStatus(v);
        }}
      />

      <div className="grid grid-cols-1 gap-5 pt-2 sm:grid-cols-2 lg:grid-cols-3">
        {page === 1 && (
          <AddCard
            title="Add New Image"
            subtitle="Upload a new image to showcase on the website gallery."
            onClick={() => setModal({ image: null })}
            className="min-h-[220px]"
          />
        )}

        {loading &&
          Array.from({ length: LIMIT }).map((_, i) => (
            <div key={i} className="aspect-[4/3.4] animate-pulse rounded-xl bg-[#efe9e2]" />
          ))}

        {!loading &&
          !error &&
          data.map((item) => (
            <GalleryCard
              key={item.id}
              item={item}
              onEdit={() => setModal({ image: item })}
              onDelete={() => setToDelete(item)}
              onPreview={() => setPreview(item)}
            />
          ))}
      </div>

      {error && (
        <p className="py-10 text-center text-sm text-[#00000099]">
          Unable to load gallery.{" "}
          <button onClick={reload} className="font-medium text-brand hover:underline">
            Retry
          </button>
        </p>
      )}

      {!loading && !error && data.length === 0 && (
        <p className="py-10 text-center text-sm text-[#00000099]">No images found.</p>
      )}

      <Pagination
        page={page}
        totalPages={Math.max(1, Math.ceil(total / LIMIT))}
        onChange={setPage}
      />

      {modal && (
        <GalleryModal
          key={modal.image?.id ?? "new"}
          image={modal.image}
          existingCategories={categoryOptions}
          onClose={() => setModal(null)}
          onSaved={reload}
        />
      )}

      {preview && <ImagePreview item={preview} onClose={() => setPreview(null)} />}

      {toDelete && (
        <ConfirmDialog
          title="Delete image?"
          message={`"${toDelete.title}" will be permanently deleted. This action cannot be undone.`}
          busy={deleting}
          onConfirm={confirmDelete}
          onCancel={() => setToDelete(null)}
        />
      )}
    </div>
  );
}

function usePagedListWithExtra(fetcher, params) {
  const [reloadKey, setReloadKey] = useState(0);
  const [res, setRes] = useState({ id: null, data: [], total: 0, stats: null, extra: null, error: false });
  const reqId = `${JSON.stringify(params)}|${reloadKey}`;

  useEffect(() => {
    let cancelled = false;
    fetcher(params)
      .then((r) => {
        if (cancelled) return;
        const { data, total, stats, ...rest } = r;
        setRes({ id: reqId, data, total, stats, extra: rest, error: false });
      })
      .catch((err) => {
        if (cancelled) return;
        console.error("Failed to load list:", err);
        setRes((s) => ({ ...s, id: reqId, error: true }));
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reqId]);

  const loading = res.id !== reqId;
  return {
    data: res.data,
    total: res.total,
    stats: res.stats,
    extra: res.extra,
    loading,
    error: !loading && res.error,
    reload: () => setReloadKey((k) => k + 1),
  };
}