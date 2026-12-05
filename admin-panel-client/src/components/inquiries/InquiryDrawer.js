"use client";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  X,
  User,
  ShoppingBasket,
  StickyNote,
  MessageSquare,
  ArrowLeftRight,
  ChevronDown,
  Trash2,
  Loader2,
} from "lucide-react";
import ConfirmDialog from "@/components/common/ConfirmDialog";
import { useUnsavedGuard } from "@/components/common/UnsavedChangesGuard";
import { STATUS_LIST } from "./StatusBadge";
import {
  addInquiryNote,
  deleteInquiryNote,
  updateInquiryStatus,
  deleteInquiry,
} from "@/services/inquiryService";
import { formatDate, formatDateTime } from "@/utils/formatDate";
import { getErrorMessage } from "@/utils/apiError";
import DrawerPortal from "@/components/common/DrawerPortal";

const NOTE_MAX = 1000;

const Section = ({ icon: Icon, title, children }) => (
  <section className="mt-6">
    <h3 className="flex items-center gap-2 border-b border-line pb-2 text-[15px] font-semibold text-[#222]">
      <Icon size={16} className="text-brand-brown" />
      {title}
    </h3>
    <div className="mt-3">{children}</div>
  </section>
);

const Row = ({ label, children }) => (
  <div className="grid grid-cols-[110px_1fr] gap-2 py-1.5 text-xs sm:grid-cols-[130px_1fr]">
    <span className="text-[#00000099]">{label}</span>
    <span className="min-w-0 break-words font-medium text-[#222]">{children}</span>
  </div>
);

const val = (v) => v || "—";


export default function InquiryDrawer({ inquiry, onClose, onChanged, onDeleted }) {
  if (!inquiry) return null;
  return (
    <DrawerContent
      key={inquiry.id}
      inquiry={inquiry}
      onClose={onClose}
      onChanged={onChanged}
      onDeleted={onDeleted}
    />
  );
}

function DrawerContent({ inquiry, onClose, onChanged, onDeleted }) {
  const [note, setNote] = useState("");
  const [status, setStatus] = useState(inquiry.status);
  const [notes, setNotes] = useState(inquiry.internalNotes || []);
  // "" | "note" | "status" | "delete" | `note-${id}` (note delete)
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);


   const dirty = note.trim() !== "" || status !== inquiry.status;
  const { requestClose, guardDialog } = useUnsavedGuard(dirty, onClose);

  // Esc => close (delete dialog open ah irundha skip)
  useEffect(() => {
    if (confirmDelete) return;
    const onKey = (e) => e.key === "Escape" && requestClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [confirmDelete, requestClose]);

  const handleAddNote = async () => {
    const text = note.trim();
    if (!text || busy) return;

    setBusy("note");
    setError("");
    try {
      const updated = await addInquiryNote(inquiry.id, text);
      setNotes(updated.internalNotes);
      setNote("");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBusy("");
    }
  };

  const handleDeleteNote = async (noteId) => {
    setBusy(`note-${noteId}`);
    setError("");
    try {
      const updated = await deleteInquiryNote(inquiry.id, noteId);
      setNotes(updated.internalNotes);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBusy("");
    }
  };

  const handleUpdateStatus = async () => {
    setBusy("status");
    setError("");
    try {
      await updateInquiryStatus(inquiry.id, status);
      const label = STATUS_LIST.find((s) => s.value === status)?.label || status;
      toast.success(`Status updated to ${label}`);
      onChanged();
      onClose();
    } catch (err) {
      const msg = getErrorMessage(err);
      setError(msg);
      toast.error(msg);
    } finally {
      setBusy("");
    }
  };

  const handleDelete = async () => {
    setBusy("delete");
    setError("");
    try {
      await deleteInquiry(inquiry.id);
      setConfirmDelete(false);
      toast.success("Inquiry deleted");
      onDeleted();
      onClose();
    } catch (err) {
      setConfirmDelete(false);
      const msg = getErrorMessage(err);
      setError(msg);
      toast.error(msg);
    } finally {
      setBusy("");
    }
  };

  return (
    <>
      <DrawerPortal>
        <>
          <div onClick={requestClose} className="fixed inset-x-0 top-0 z-[60] h-dvh bg-black/40" />
          <aside className="fixed right-0 top-0 z-[70] flex h-dvh w-full max-w-[420px] flex-col bg-white shadow-2xl">
        {/* Header */}
        <div className="flex h-14 shrink-0 items-center justify-between bg-cream px-5 sm:h-[70px]">
          <span className="text-xs text-[#00000099]">
            Received {formatDate(inquiry.date)}
          </span>
          <button
            onClick={requestClose}
            aria-label="Close"
            className="rounded p-1 hover:bg-white/60"
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-5 pb-6 sm:px-6">
          <Section icon={User} title="Customer Information">
            <Row label="Full Name">{inquiry.fullName}</Row>
            <Row label="Mobile Number">
              {inquiry.mobile ? (
                <a href={`tel:${inquiry.mobile}`} className="hover:text-brand">
                  {inquiry.mobile}
                </a>
              ) : (
                "—"
              )}
            </Row>
            <Row label="Email">
              {inquiry.email ? (
                <a href={`mailto:${inquiry.email}`} className="hover:text-brand">
                  {inquiry.email}
                </a>
              ) : (
                "—"
              )}
            </Row>
            <Row label="Company">{val(inquiry.company)}</Row>
          </Section>

          <Section icon={ShoppingBasket} title="Product Information">
            <Row label="Product Category">{val(inquiry.productCategory)}</Row>
            <Row label="Product">{val(inquiry.product)}</Row>
            <Row label="Colour">{val(inquiry.colour)}</Row>
            <Row label="Thickness">{val(inquiry.thickness)}</Row>
          </Section>

          <Section icon={StickyNote} title="Additional Notes">
            <p className="whitespace-pre-line break-words rounded-md border border-line p-3 text-[13px] leading-relaxed text-[#444]">
              {inquiry.notes ? (
                <>&ldquo;{inquiry.notes}&rdquo;</>
              ) : (
                "No message from customer."
              )}
            </p>
          </Section>

          <Section icon={MessageSquare} title="Internal Notes">
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value.slice(0, NOTE_MAX))}
              onKeyDown={(e) => {
                // Ctrl/Cmd + Enter => add note
                if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) handleAddNote();
              }}
              placeholder="Add internal note..."
              rows={3}
              className="w-full resize-none rounded-md border border-line p-3 text-xs outline-none focus:border-brand"
            />
            <div className="mt-2 flex items-center justify-between gap-3">
              <span className="text-[10px] text-[#00000066]">
                {note.length}/{NOTE_MAX}
              </span>
              <button
                onClick={handleAddNote}
                disabled={!!busy || !note.trim()}
                className="flex items-center gap-1.5 rounded-sm bg-brand px-5 py-1.5 text-xs font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50"
              >
                {busy === "note" && <Loader2 size={12} className="animate-spin" />}
                Add Note
              </button>
            </div>

            {notes.length > 0 ? (
              <ul className="mt-3 space-y-2">
                {notes.map((n) => (
                  <li
                    key={n.id}
                    className="flex items-start gap-2 rounded-md bg-surface p-3 text-xs text-[#444]"
                  >
                    <div className="min-w-0 flex-1">
                      <span className="whitespace-pre-line break-words">{n.text}</span>
                      <span className="mt-1 block text-[10px] text-[#00000066]">
                        {formatDateTime(n.createdAt)}
                      </span>
                    </div>
                    <button
                      onClick={() => handleDeleteNote(n.id)}
                      disabled={!!busy}
                      aria-label="Delete note"
                      className="shrink-0 rounded p-1 text-[#00000066] hover:bg-red-50 hover:text-red-500 disabled:opacity-50"
                    >
                      {busy === `note-${n.id}` ? (
                        <Loader2 size={13} className="animate-spin" />
                      ) : (
                        <Trash2 size={13} />
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-center text-[11px] text-[#00000066]">
                No internal notes yet.
              </p>
            )}
          </Section>
        </div>

        {/* Sticky footer: Status update + delete */}
        <div className="shrink-0 border-t border-line bg-white px-5 py-4 sm:px-6">
          {error && (
            <div className="mb-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-600">
              {error}
            </div>
          )}

          <h3 className="flex items-center gap-2 text-[15px] font-semibold text-[#222]">
            <ArrowLeftRight size={16} className="text-brand-brown" />
            Status Update
          </h3>

          <div className="relative mt-3">
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="h-10 w-full appearance-none rounded-md border border-brand-brown bg-white px-3 text-xs outline-none"
            >
              {STATUS_LIST.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
            <ChevronDown
              size={14}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
            />
          </div>

          <button
            onClick={handleUpdateStatus}
            disabled={!!busy || status === inquiry.status}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-md bg-brand-brown py-2.5 text-[11px] font-semibold uppercase tracking-wider text-white shadow-md transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {busy === "status" && <Loader2 size={13} className="animate-spin" />}
            Update Status
          </button>

          <button
            onClick={() => setConfirmDelete(true)}
            disabled={!!busy}
            className="mt-3 flex w-full items-center justify-center gap-1.5 py-1 text-xs font-medium text-red-500 hover:text-red-600 disabled:opacity-50"
          >
            <Trash2 size={13} /> Delete inquiry
          </button>
        </div>
          </aside>

      {confirmDelete && (
        <ConfirmDialog
          title="Delete inquiry?"
          message={`The inquiry from ${inquiry.fullName} will be permanently deleted. This action cannot be undone.`}
          busy={busy === "delete"}
          onConfirm={handleDelete}
          onCancel={() => setConfirmDelete(false)}
        />
      )}
       {guardDialog}
        </>
      </DrawerPortal>
    </>
  );
}