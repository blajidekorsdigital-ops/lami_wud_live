"use client";
import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
// import Link from "next/link";
import { Search, ZoomIn } from "lucide-react";
import SummaryApi from "@/common/SummaryApi";
import api from "@/common/apiClient";
import DecorModal from "./DecorModal";
import { flattenMaterials } from "@/common/decorMaterials";

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

const CollectionDesigns = ({ collectionId }) => {
  const [designs, setDesigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("All Decors");
  const [query, setQuery] = useState("");
  const [selectedDesign, setSelectedDesign] = useState(null);
  // const [previewMode, setPreviewMode] = useState("material");
  // const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    if (!collectionId) return;

    const fetchCollectionDesigns = async () => {
      try {
        setLoading(true);
        const res = await api({
          ...SummaryApi.getAllDesigns,
          params: {
            collection: collectionId,
            status: "Published",
            catalogueVisibility: true,
            paginate: false,
          },
        });

        if (res.data?.success) {
          const list = res.data?.data?.designs || [];
          // Extra frontend guard in case status wasn't filtered
          setDesigns(
            flattenMaterials(list).filter((m) => m.seriesId === collectionId),
          );
        }
      } catch (error) {
        console.error("Failed to fetch collection designs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCollectionDesigns();
  }, [collectionId]);

  // Dynamic filter tabs: All Decors, New Arrivals, + Category names from designs
  const tabs = ["All Decors", "New Arrivals"];

  // Filtered designs by tab & search query (name or SKU)
  const filteredDesigns = useMemo(() => {
    const q = query.trim().toLowerCase();
    return designs.filter(
      (d) =>
        (activeTab === "All Decors" || d.isNewArrival) &&
        (!q || d.designName?.toLowerCase().includes(q)),
    );
  }, [designs, activeTab, query]);

  const openModal = (design) => setSelectedDesign(design);

  return (
    <section className="w-full bg-[#FAF9F6] pb-16">
      {/* Top Filter & Search Bar */}
      <div className="border-b border-[#E9E4DF] bg-white py-5">
        <div className={wrapper}>
          {/* <div className="mb-4">
            <Link
              href="/decors"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#00000099] transition-colors hover:text-[#F68B1F]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to All Collections
            </Link>
          </div> */}

          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Filter Tabs */}
            <div className="flex flex-wrap items-center gap-2">
              {tabs.map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`rounded-md border px-4 py-2 text-xs font-medium transition-colors duration-200 ${
                      isActive
                        ? "border-[#F68B1F] bg-[#F68B1F] text-white"
                        : "border-[#E9E4DF] bg-white text-[#222222] hover:border-[#F68B1F] hover:text-[#F68B1F]"
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            {/* Search + Count */}
            <div className="flex items-center gap-3">
              <div className="relative w-full sm:w-[260px]">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by Decor Name..."
                  className="w-full rounded-md border border-[#E9E4DF] bg-white py-2 pl-3.5 pr-9 text-xs text-[#222222] outline-none transition-colors placeholder:text-[#00000066] focus:border-[#F68B1F]"
                />
                <Search className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#00000066]" />
              </div>

              <div className="shrink-0 rounded-md border border-[#E9E4DF] bg-white px-3.5 py-2 text-xs font-medium text-[#222222]">
                {filteredDesigns.length}{" "}
                {filteredDesigns.length === 1 ? "Design" : "Designs"}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Cards Grid */}
      <div className={`${wrapper} pt-10`}>
        {loading ? (
          <div className="grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {Array.from({ length: 10 }).map((_, idx) => (
              <div
                key={idx}
                className="overflow-hidden rounded-xl border border-[#E9E4DF] bg-white"
              >
                <div className="aspect-[4/3] w-full animate-pulse bg-[#EFECE8]" />
                <div className="space-y-2 p-3.5">
                  <div className="h-3.5 w-3/4 animate-pulse rounded bg-[#EFECE8]" />
                  <div className="h-3 w-1/3 animate-pulse rounded bg-[#EFECE8]" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredDesigns.length ? (
          <div className="grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {filteredDesigns.map((design) => {
              const imgUrl = design.url;

              return (
                <div
                  key={design._id}
                  onClick={() => openModal(design)}
                  className="group cursor-pointer overflow-hidden rounded-xl border border-[#E9E4DF] bg-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F7F5F1]">
                    {imgUrl ? (
                      <Image
                        src={imgUrl}
                        alt={design.designName}
                        fill
                        sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, (max-width: 1280px) 25vw, 20vw"
                        unoptimized
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : null}

                    <button
                      type="button"
                      aria-label={`Preview ${design.designName}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        openModal(design);
                      }}
                      className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-[#222222] shadow-sm transition-transform duration-200 hover:scale-110"
                    >
                      <ZoomIn className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="bg-white p-3.5">
                    <h3 className="truncate text-[13px] font-semibold text-[#222222]">
                      {design.designName}
                    </h3>
                    {/* <p className="mt-1 text-[11px] font-normal text-[#00000080]">
                      SKU: {design.skuCode}
                    </p> */}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="py-20 text-center text-sm text-[#00000080]">
            No decors found matching your filter.
          </p>
        )}
      </div>

      {selectedDesign && (
        <DecorModal
          item={selectedDesign}
          items={designs.filter((d) => d.designId === selectedDesign.designId)}
          onSelect={setSelectedDesign}
          onClose={() => setSelectedDesign(null)}
        />
      )}
    </section>
  );
};

export default CollectionDesigns;
