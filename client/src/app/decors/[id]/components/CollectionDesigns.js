"use client";
import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
// import Link from "next/link";
import { Search, X, ZoomIn } from "lucide-react";
import SummaryApi from "@/common/SummaryApi";
import api from "@/common/apiClient";

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

const CollectionDesigns = ({ collectionId }) => {
  const [designs, setDesigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("All Decors");
  const [query, setQuery] = useState("");
  const [selectedDesign, setSelectedDesign] = useState(null);
  const [previewMode, setPreviewMode] = useState("material");
  const [activeImageIndex, setActiveImageIndex] = useState(0);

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
            list.filter(
              (d) =>
                d.status === "Published" && d.catalogueVisibility !== false,
            ),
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
  const tabs = useMemo(() => {
    const categoryNames = [
      ...new Set(
        designs.map((d) => d.category?.collectionName?.trim()).filter(Boolean),
      ),
    ];

    return ["All Decors", "New Arrivals", ...categoryNames];
  }, [designs]);

  // Filtered designs by tab & search query (name or SKU)
  const filteredDesigns = useMemo(() => {
    const q = query.trim().toLowerCase();

    return designs
      .filter((d) => {
        if (activeTab === "All Decors") return true;
        if (activeTab === "New Arrivals") return d.isNewArrival === true;
        return d.category?.collectionName?.trim() === activeTab;
      })
      .filter((d) => {
        if (!q) return true;
        return (
          d.designName?.toLowerCase().includes(q) ||
          d.skuCode?.toLowerCase().includes(q)
        );
      });
  }, [designs, activeTab, query]);

  const openModal = (design) => {
    setSelectedDesign(design);
    setPreviewMode("material");
    setActiveImageIndex(0);
  };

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
                  placeholder="Search by Decor Name or SKU..."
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
              const imgUrl =
                design.materialImages?.[0]?.url ||
                design.interiorImages?.[0]?.url ||
                "";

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

      {/* Preview Lightbox Modal */}
      {selectedDesign && (
        <div
          onClick={() => setSelectedDesign(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedDesign(null)}
              aria-label="Close modal"
              className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#222222] shadow hover:bg-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2">
              {/* Image & Thumbnails Column */}
              <div className="flex flex-col">
                {(() => {
                  const currentImages =
                    previewMode === "interior"
                      ? selectedDesign.interiorImages || []
                      : selectedDesign.materialImages || [];
                  const activeImgUrl =
                    currentImages[activeImageIndex]?.url ||
                    currentImages[0]?.url ||
                    "";

                  return (
                    <>
                      <div className="relative aspect-square w-full bg-[#F7F5F1]">
                        <Image
                          src={activeImgUrl}
                          alt={selectedDesign.designName}
                          fill
                          unoptimized
                          className="object-cover"
                        />

                        {/* Texture / Interior Toggle Buttons */}
                        {selectedDesign.materialImages?.length > 0 &&
                          selectedDesign.interiorImages?.length > 0 && (
                            <div className="absolute bottom-3 left-3 flex gap-2 z-10">
                              <button
                                type="button"
                                onClick={() => {
                                  setPreviewMode("material");
                                  setActiveImageIndex(0);
                                }}
                                className={`rounded-md px-2.5 py-1 text-[11px] font-medium shadow-sm ${
                                  previewMode === "material"
                                    ? "bg-[#F68B1F] text-white"
                                    : "bg-white/90 text-[#222222]"
                                }`}
                              >
                                Texture ({selectedDesign.materialImages.length})
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setPreviewMode("interior");
                                  setActiveImageIndex(0);
                                }}
                                className={`rounded-md px-2.5 py-1 text-[11px] font-medium shadow-sm ${
                                  previewMode === "interior"
                                    ? "bg-[#F68B1F] text-white"
                                    : "bg-white/90 text-[#222222]"
                                }`}
                              >
                                In Interior (
                                {selectedDesign.interiorImages.length})
                              </button>
                            </div>
                          )}
                      </div>

                      {/* Multiple Images Thumbnail Strip */}
                      {currentImages.length > 1 && (
                        <div className="flex gap-2 border-t border-[#E9E4DF] bg-white p-3 overflow-x-auto">
                          {currentImages.map((img, idx) => (
                            <button
                              key={img._id || idx}
                              type="button"
                              onClick={() => setActiveImageIndex(idx)}
                              className={`relative h-12 w-12 shrink-0 overflow-hidden rounded-md border-2 transition-all ${
                                activeImageIndex === idx
                                  ? "border-[#F68B1F] scale-105"
                                  : "border-transparent opacity-60 hover:opacity-100"
                              }`}
                            >
                              <Image
                                src={img.url}
                                alt="thumbnail"
                                fill
                                unoptimized
                                className="object-cover"
                              />
                            </button>
                          ))}
                        </div>
                      )}
                    </>
                  );
                })()}
              </div>

              <div className="flex flex-col justify-between p-6">
                <div>
                  {selectedDesign.category?.collectionName && (
                    <span className="inline-block rounded-full bg-[#FEF0DC] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#F68B1F]">
                      {selectedDesign.category.collectionName}
                    </span>
                  )}

                  <h3 className="mt-2 text-xl font-semibold text-[#222222]">
                    {selectedDesign.designName}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#00000080]">
                    SKU: {selectedDesign.skuCode}
                  </p>

                  {selectedDesign.shortDescription && (
                    <p className="mt-3 text-xs leading-relaxed text-[#00000099]">
                      {selectedDesign.shortDescription}
                    </p>
                  )}

                  {selectedDesign.thicknessOptions?.length > 0 && (
                    <div className="mt-4">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#222222]">
                        Thickness
                      </p>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {selectedDesign.thicknessOptions.map((t) => (
                          <span
                            key={t}
                            className="rounded border border-[#E9E4DF] px-2 py-0.5 text-[11px] text-[#222222]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedDesign.availableSheetSizes?.length > 0 && (
                    <div className="mt-3">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#222222]">
                        Sheet Sizes
                      </p>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {selectedDesign.availableSheetSizes.map((size) => (
                          <span
                            key={size}
                            className="rounded border border-[#E9E4DF] px-2 py-0.5 text-[11px] text-[#222222]"
                          >
                            {size}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedDesign.finishTextures?.length > 0 && (
                    <div className="mt-3">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#222222]">
                        Finish & Texture
                      </p>
                      <p className="mt-1 text-xs text-[#00000099]">
                        {selectedDesign.finishTextures.join(", ")}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default CollectionDesigns;
