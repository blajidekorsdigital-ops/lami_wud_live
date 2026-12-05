"use client";
import React, { useEffect, useState } from "react";
import { X, Trash2, Layers, Loader2 } from "lucide-react";
import { toast } from "react-toastify";
import ConfirmDialog from "@/components/common/ConfirmDialog";
import { deleteCollection } from "@/services/collectionService";
import { getErrorMessage } from "@/utils/apiError";

const Group = ({ title, icon: Icon, items, counts, deletingId, onDelete, emptyText }) => (
  <section className="mt-5 first:mt-0">
    <h3 className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#222]">
      <Icon size={13} className="text-brand" />
      {title} ({items.length})
    </h3>

    {items.length === 0 ? (
      <p className="rounded-md border border-dashed border-line py-4 text-center text-[11px] text-[#00000066]">
        {emptyText}
      </p>
    ) : (
      <ul className="divide-y divide-line rounded-lg border border-line">
        {items.map((c) => {
          const count = counts?.[c.id];
          const linked = typeof count === "number" && count > 0;
          return (
            <li key={c.id} className="flex items-center gap-3 px-3 py-2.5">
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-medium text-[#222]">{c.name}</p>
                {typeof count === "number" && (
                  <p className="text-[10px] text-[#00000099]">
                    {count} {count === 1 ? "design" : "designs"} linked
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => onDelete(c)}
                disabled={linked || !!deletingId}
                title={linked ? "Remove the linked designs first" : "Delete"}
                aria-label={`Delete ${c.name}`}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-line text-red-500 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
              >
                {deletingId === c.id ? (
                  <Loader2 size={13} className="animate-spin" />
                ) : (
                  <Trash2 size={13} />
                )}
              </button>
            </li>
          );
        })}
      </ul>
    )}
  </section>
);

export default function CollectionHistoryModal({
  seriesList,
  seriesCounts,
  onClose,
  onDeleted,
}) {
  const [target, setTarget] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  // Esc closes this modal (skipped while the confirm dialog is open)
  useEffect(() => {
    if (target) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [target, onClose]);

  const confirmDelete = async () => {
    const item = target;
    setDeletingId(item.id);
    try {
      await deleteCollection(item.id);
      toast.success(`"${item.name}" deleted`);
      setTarget(null);
      onDeleted(item.id);
    } catch (err) {
      // backend blocks deletion when designs are linked
      toast.error(getErrorMessage(err));
      setTarget(null);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <>
      <div className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-4">
        <div onClick={onClose} className="absolute inset-0 bg-black/40" />
        <div className="relative flex max-h-[88dvh] w-full max-w-[460px] flex-col overflow-hidden rounded-xl bg-white shadow-2xl">
          <div className="flex shrink-0 items-center justify-between border-b border-line px-5 py-4">
            <div>
              <h2 className="text-base font-semibold text-[#222]">Series History</h2>
              <p className="mt-0.5 text-[11px] text-[#00000099]">
                Series that have no designs can be deleted.
              </p>
            </div>
            <button onClick={onClose} aria-label="Close" className="rounded p-1 text-[#00000099] hover:bg-surface">
              <X size={18} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-4">
            <Group
              title="Series"
              icon={Layers}
              items={seriesList}
              counts={seriesCounts}
              deletingId={deletingId}
              onDelete={setTarget}
              emptyText="No series created yet."
            />
          </div>
        </div>
      </div>

      {target && (
        <ConfirmDialog
          title="Delete series?"
          message={`"${target.name}" will be permanently deleted. This action cannot be undone.`}
          busy={!!deletingId}
          onConfirm={confirmDelete}
          onCancel={() => setTarget(null)}
        />
      )}
    </>
  );
}