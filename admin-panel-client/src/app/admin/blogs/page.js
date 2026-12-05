"use client";
import React, { useState } from "react";
import { toast } from "react-toastify";
import { FileText, CheckCircle2, Pencil, LayoutGrid } from "lucide-react";
import SearchBar from "@/components/common/SearchBar";
import StatGrid from "@/components/common/StatGrid";
import AddCard from "@/components/common/AddCard";
import ConfirmDialog from "@/components/common/ConfirmDialog";
import Pagination from "@/components/inquiries/Pagination";
import BlogCard from "@/components/blogs/BlogCard";
import BlogDrawer from "@/components/blogs/BlogDrawer";
import usePagedList from "@/hooks/usePagedList";
import { getBlogs, deleteBlog } from "@/services/blogService";
import BlogPreview from "@/components/blogs/BlogPreview";
import { getErrorMessage } from "@/utils/apiError";

const LIMIT = 5; // page 1 la Add card sethu 6 = 3x2

const STATUS_OPTIONS = [
  { value: "all", label: "All status" },
  { value: "Published", label: "Published" },
  { value: "Draft", label: "Draft" },
];


const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "";

export default function BlogsPage() {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("all");
  const [search, setSearch] = useState("");

  const [drawer, setDrawer] = useState(null); // { blog: null } = add, { blog: obj } = edit
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const [preview, setPreview] = useState(null);

  const { data, total, stats, loading, error, reload } = usePagedList(getBlogs, {
    page,
    limit: LIMIT,
    search,
    status,
  });

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      await deleteBlog(toDelete.id);
      toast.success("Blog deleted");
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
    { label: "Total Blogs", value: stats?.total, icon: FileText },
    { label: "Published", value: stats?.published, icon: CheckCircle2 },
    { label: "Drafts", value: stats?.drafts, icon: Pencil },
    { label: "Categories", value: stats?.categories, icon: LayoutGrid },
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

      <p className="pt-1 text-xs font-semibold text-[#222]">All Blogs ({total})</p>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {page === 1 && (
          <AddCard
            title="Add New Blog"
            subtitle="Create and publish a new article"
            onClick={() => setDrawer({ blog: null })}
            className="min-h-[300px]"
          />
        )}

        {loading &&
          Array.from({ length: LIMIT }).map((_, i) => (
            <div key={i} className="h-[340px] animate-pulse rounded-xl bg-[#efe9e2]" />
          ))}

        {!loading &&
          !error &&
          data.map((b) => (
            <BlogCard
              key={b.id}
              blog={b}
              onEdit={() => setDrawer({ blog: b })}
              onDelete={() => setToDelete(b)}
              onPreview={() => setPreview(b)}
            />
          ))}
      </div>

      {error && (
        <p className="py-10 text-center text-sm text-[#00000099]">
          Unable to load blogs.{" "}
          <button onClick={reload} className="font-medium text-brand hover:underline">
            Retry
          </button>
        </p>
      )}

      {!loading && !error && data.length === 0 && (
        <p className="py-10 text-center text-sm text-[#00000099]">No blogs found.</p>
      )}

      <Pagination
        page={page}
        totalPages={Math.max(1, Math.ceil(total / LIMIT))}
        onChange={setPage}
      />

      {drawer && (
        <BlogDrawer
          key={drawer.blog?.id ?? "new"}
          blog={drawer.blog}
          onClose={() => setDrawer(null)}
          onSaved={reload}
        />
      )}

      {toDelete && (
        <ConfirmDialog
          title="Delete blog?"
          message={`"${toDelete.title}" will be permanently deleted. This action cannot be undone.`}
          busy={deleting}
          onConfirm={confirmDelete}
          onCancel={() => setToDelete(null)}
        />
      )}


   {preview && (
  <BlogPreview
    blog={preview}
    onOpenLive={() => window.open(`${SITE_URL}/blog/${preview.slug}`, "_blank", "noopener,noreferrer")}
    onClose={() => setPreview(null)}
  />
)}
    </div>
  );
}