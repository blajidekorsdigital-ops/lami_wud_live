"use client";
import React, { useMemo, useState } from "react";
import { toast } from "react-toastify";
import { Plus, Layers, Star } from "lucide-react";
import ConfirmDialog from "@/components/common/ConfirmDialog";
import Pagination from "@/components/inquiries/Pagination";
import DecorCard from "@/components/decor/DecorCard";
import DecorFilters from "@/components/decor/DecorFilters";
import DecorDrawer from "@/components/decor/DecorDrawer";
import DecorPreview from "@/components/decor/DecorPreview";
import CollectionModal from "@/components/decor/CollectionModal";
import CollectionHistoryModal from "@/components/decor/CollectionHistoryModal";
import usePagedList from "@/hooks/usePagedList";
import { getDecorDesigns, deleteDesign } from "@/services/decorService";
import { listSeries } from "@/services/collectionService";
import { getErrorMessage } from "@/utils/apiError";

const LIMIT = 12;
const DEFAULT_FILTERS = { search: "", series: "all", status: "all" };

export default function DecorDesignsPage() {
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [view, setView] = useState("grid");
  const [resetKey, setResetKey] = useState(0);

  const [drawer, setDrawer] = useState(null); // { design: null } = add, { design: obj } = edit
  const [preview, setPreview] = useState(null);
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [collectionModal, setCollectionModal] = useState(false);
  const [historyModal, setHistoryModal] = useState(false);

  const { data: seriesList, reload: reloadSeries } = usePagedList(listSeries, {});
  const { data, total, stats, loading, error, reload } = usePagedList(getDecorDesigns, {
    page,
    limit: LIMIT,
    ...filters,
  });

  const applyFilter = (patch) => {
    setPage(1);
    setFilters((f) => ({ ...f, ...patch }));
  };

  const handleReset = () => {
    setPage(1);
    setFilters(DEFAULT_FILTERS);
    setResetKey((k) => k + 1);
  };

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      await deleteDesign(toDelete.id);
      toast.success("Design deleted");
      setToDelete(null);
      if (data.length === 1 && page > 1) setPage(page - 1);
      else reload();
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setDeleting(false);
    }
  };

  const statCards = useMemo(() => {
    const cards = [
      { label: "Total Designs", value: stats?.total, icon: Layers },
      ...seriesList.slice(0, 3).map((c) => ({
        label: c.name,
        value: stats?.bySeries?.[c.id] ?? 0,
        icon: Layers,
      })),
      { label: "New Arrivals", value: stats?.newArrivals, icon: Star },
    ];
    return cards;
  }, [stats, seriesList]);

  const gridCls =
    view === "grid"
      ? "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      : "flex flex-col gap-3";

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-[#222] sm:text-2xl">Decor Designs Collection</h2>
          <p className="mt-1 text-[11px] text-[#00000099] sm:text-xs">
            Manage decor series, material designs and applied interior previews.
          </p>
        </div>
        <button
          onClick={() => setDrawer({ design: null })}
          className="flex h-10 items-center justify-center gap-2 rounded-lg bg-brand px-5 text-xs font-semibold text-white hover:opacity-90"
        >
          <Plus size={14} /> Add New Design
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
        {statCards.map(({ label, value, icon: Icon }, i) => (
          <div
            key={`${label}-${i}`}
            className="flex items-center gap-3 rounded-xl border border-line bg-white p-3.5 last:col-span-2 md:last:col-span-1"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-orange-500">
              <Icon size={16} />
            </span>
            <div className="min-w-0">
              <p className="truncate text-[10px] text-[#00000099]">{label}</p>
              <p className="text-xl font-semibold leading-tight text-[#222]">{value ?? 0}</p>
            </div>
          </div>
        ))}
      </div>

      <DecorFilters
        key={resetKey}
        filters={filters}
        seriesList={seriesList}
        counts={stats?.bySeries}
        view={view}
        onSearch={(v) => applyFilter({ search: v })}
        onFilter={applyFilter}
        onViewChange={setView}
        onAddCollection={() => setCollectionModal(true)}
        onHistory={() => setHistoryModal(true)}
        onReset={handleReset}
      />

      <div className={gridCls}>
        {loading &&
          Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className={`animate-pulse rounded-xl bg-[#efe9e2] ${view === "grid" ? "h-[270px]" : "h-[120px]"}`}
            />
          ))}

        {!loading &&
          !error &&
          data.map((d) => (
            <DecorCard
              key={d.id}
              design={d}
              view={view}
              onEdit={() => setDrawer({ design: d })}
              onDelete={() => setToDelete(d)}
              onPreview={() => setPreview(d)}
            />
          ))}
      </div>

      {error && (
        <p className="py-10 text-center text-sm text-[#00000099]">
          Unable to load designs.{" "}
          <button onClick={reload} className="font-medium text-brand hover:underline">
            Retry
          </button>
        </p>
      )}

      {!loading && !error && data.length === 0 && (
        <p className="py-10 text-center text-sm text-[#00000099]">No designs found.</p>
      )}

      <Pagination page={page} totalPages={Math.max(1, Math.ceil(total / LIMIT))} onChange={setPage} />

      {drawer && (
        <DecorDrawer
          key={drawer.design?.id ?? "new"}
          design={drawer.design}
          seriesList={seriesList}
          onClose={() => setDrawer(null)}
          onSaved={reload}
        />
      )}

      {preview && (
        <DecorPreview
          design={preview}
          onClose={() => setPreview(null)}
          onEdit={() => {
            setDrawer({ design: preview });
            setPreview(null);
          }}
        />
      )}

      {collectionModal && (
        <CollectionModal
          onClose={() => setCollectionModal(false)}
          onSaved={() => {
            reloadSeries();
            reload();
          }}
        />
      )}

      {historyModal && (
        <CollectionHistoryModal
          seriesList={seriesList}
          seriesCounts={stats?.bySeries}
          onClose={() => setHistoryModal(false)}
          onDeleted={(id) => {
            // a deleted item must not stay selected in the filters
            if (filters.series === id) handleReset();
            reloadSeries();
            reload();
          }}
        />
      )}

      {toDelete && (
        <ConfirmDialog
          title="Delete design?"
          message={`"${toDelete.name}" will be permanently deleted. This action cannot be undone.`}
          busy={deleting}
          onConfirm={confirmDelete}
          onCancel={() => setToDelete(null)}
        />
      )}
    </div>
  );
}