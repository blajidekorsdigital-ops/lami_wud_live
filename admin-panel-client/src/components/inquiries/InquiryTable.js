import React from "react";
import { MoreVertical } from "lucide-react";
import StatusBadge from "./StatusBadge";
import Pagination from "./Pagination";
import { formatDate } from "@/utils/formatDate";

export default function InquiryTable({
  rows,
  loading,
  error,
  onRetry,
  page,
  totalPages,
  onPageChange,
  onView,
}) {
  const empty = !loading && !error && rows.length === 0;

  return (
    <div className="mt-4 overflow-hidden rounded-xl bg-surface sm:mt-5">
      {/* ---------- Desktop / tablet table ---------- */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-[680px] text-left">
          <thead>
            <tr className="bg-cream text-[13px] font-medium text-[#222]">
              <th className="px-6 py-5">Full Name</th>
              <th className="px-3 py-5">Product Category</th>
              <th className="px-3 py-5">Product</th>
              <th className="px-3 py-5">Date</th>
              <th className="px-3 py-5 text-center">Status</th>
              <th className="px-6 py-5 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {loading &&
              Array.from({ length: 6 }).map((_, i) => (
                <tr key={i} className="animate-pulse">
                  <td colSpan={6} className="px-6 py-3">
                    <div className="h-6 rounded bg-[#efe9e2]" />
                  </td>
                </tr>
              ))}

            {!loading &&
              !error &&
              rows.map((r) => (
                <tr
                  key={r.id}
                  onClick={() => onView(r)}
                  className="cursor-pointer text-[13px] text-[#444] transition-colors hover:bg-white/70"
                >
                  <td className="px-6 py-[13px]">{r.fullName}</td>
                  <td className="px-3 py-[13px]">{r.productCategory || "—"}</td>
                  <td className="px-3 py-[13px]">{r.product || "—"}</td>
                  <td className="whitespace-nowrap px-3 py-[13px]">
                    {formatDate(r.date)}
                  </td>
                  <td className="px-3 py-[13px] text-center">
                    <StatusBadge status={r.status} />
                  </td>
                  <td className="px-6 py-[13px] text-center">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onView(r);
                      }}
                      aria-label="View details"
                      className="rounded p-1 hover:bg-cream"
                    >
                      <MoreVertical size={16} />
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      {/* ---------- Mobile card list ---------- */}
      <ul className="divide-y divide-line md:hidden">
        {loading &&
          Array.from({ length: 5 }).map((_, i) => (
            <li key={i} className="animate-pulse px-4 py-4">
              <div className="h-4 w-2/5 rounded bg-[#efe9e2]" />
              <div className="mt-2 h-3 w-3/5 rounded bg-[#efe9e2]" />
            </li>
          ))}

        {!loading &&
          !error &&
          rows.map((r) => (
            <li key={r.id}>
              <button
                onClick={() => onView(r)}
                className="flex w-full items-start justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-white/70"
              >
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-medium text-[#222]">
                    {r.fullName}
                  </p>
                  <p className="mt-0.5 truncate text-[12px] text-[#444]">
                    {r.productCategory || "—"}
                    {r.product ? ` • ${r.product}` : ""}
                  </p>
                  <p className="mt-1 text-[11px] text-[#00000080]">
                    {formatDate(r.date)}
                  </p>
                </div>
                <StatusBadge status={r.status} />
              </button>
            </li>
          ))}
      </ul>

      {/* ---------- States ---------- */}
      {error && (
        <div className="px-4 py-14 text-center">
          <p className="text-sm text-[#00000099]">
            Unable to load inquiries. Please try again.
          </p>
          <button
            onClick={onRetry}
            className="mt-4 rounded-md bg-brand px-5 py-2 text-xs font-medium text-white hover:opacity-90"
          >
            Retry
          </button>
        </div>
      )}

      {empty && (
        <p className="px-4 py-14 text-center text-sm text-[#00000099]">
          No inquiries found.
        </p>
      )}

      <Pagination page={page} totalPages={totalPages} onChange={onPageChange} />
    </div>
  );
}