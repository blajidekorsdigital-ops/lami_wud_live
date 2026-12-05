"use client";
import React, { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "react-toastify";
import SearchBar from "@/components/common/SearchBar";
import StatCards from "@/components/inquiries/StatCards";
import InquiryTable from "@/components/inquiries/InquiryTable";
import InquiryDrawer from "@/components/inquiries/InquiryDrawer";
import usePagedList from "@/hooks/usePagedList";
import { useNotifications } from "@/context/NotificationContext";
import { getInquiries, getInquiryById } from "@/services/inquiryService";

const LIMIT = 10;

function InquiriesContent() {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  const router = useRouter();
  const searchParams = useSearchParams();
  const openId = searchParams.get("open");

  const { enquiryTick } = useNotifications();

  const { data, total, stats, loading, error, reload } = usePagedList(
    getInquiries,
    { page, limit: LIMIT, search, status, _t: enquiryTick }
  );

  // open the inquiry when arriving from a notification click (?open=<id>)
  useEffect(() => {
    if (!openId) return;
    let cancelled = false;

    getInquiryById(openId)
      .then((inq) => {
        if (!cancelled) setSelected(inq);
      })
      .catch(() => {
        if (!cancelled) toast.error("This inquiry no longer exists");
      })
      .finally(() => {
        // remove ?open= so a refresh does not reopen the drawer
        if (!cancelled) router.replace("/admin/inquiries");
      });

    return () => {
      cancelled = true;
    };
  }, [openId, router]);

  const handleDeleted = () => {
    if (data.length === 1 && page > 1) setPage(page - 1);
    else reload();
  };

  return (
    <div className="space-y-3 sm:space-y-4">
      <SearchBar
        onSearch={(v) => {
          setPage(1);
          setSearch(v);
        }}
      />

      <StatCards
        stats={stats}
        status={status}
        onStatusChange={(v) => {
          setPage(1);
          setStatus(v);
        }}
      />

      <InquiryTable
        rows={data}
        loading={loading}
        error={error}
        onRetry={reload}
        page={page}
        totalPages={Math.max(1, Math.ceil(total / LIMIT))}
        onPageChange={setPage}
        onView={setSelected}
      />

      <InquiryDrawer
        inquiry={selected}
        onClose={() => setSelected(null)}
        onChanged={reload}
        onDeleted={handleDeleted}
      />
    </div>
  );
}

export default function InquiriesPage() {
  return (
    <Suspense fallback={null}>
      <InquiriesContent />
    </Suspense>
  );
}