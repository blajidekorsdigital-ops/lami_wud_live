"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Masonry from "react-masonry-css";
import { Search } from "lucide-react";
import api from "@/common/apiClient";
import SummaryApi from "@/common/SummaryApi";
// import { cloudinary } from "@/assets/Cloudinary";

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

const breakpointColumns = {
  default: 4,
  1280: 3,
  768: 2,
  480: 2,
};

// Works for Cloudinary URL strings and next static imports
const src = (img) => (typeof img === "string" ? img : img?.src);

const GalleryGrid = () => {
  const ref = useRef(null);
  const [active, setActive] = useState("All");
  const [query, setQuery] = useState("");
  const [galleryItems, setGalleryItems] = useState([]);
  const [categories, setCategories] = useState(["All"]);

  useEffect(() => {
    const fetchGalleries = async () => {
      try {
        const res = await api({
          ...SummaryApi.getAllGalleries,
          params: {
            status: "Active",
            paginate: false,
          },
        });

        if (res.data?.success) {
          const galleries = res.data?.data?.galleries || [];

          const formattedItems = galleries.flatMap((gallery) =>
            (gallery.images || []).map((image, index) => ({
              id: `${gallery._id}-${image._id || index}`,

              categories: (gallery.categories || [])
                .map((category) =>
                  typeof category === "string"
                    ? category
                    : category.name || category.title || "",
                )
                .filter(Boolean),

              title: gallery.imageTitle || "",
              img: image.url,
            })),
          );

          const activeCategories = [
            ...new Set(formattedItems.flatMap((item) => item.categories)),
          ];

          setGalleryItems(formattedItems);
          setCategories(["All", ...activeCategories]);
        }
      } catch (error) {
        console.error("Failed to fetch gallery images:", error);
      }
    };

    fetchGalleries();
  }, []);

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return galleryItems
      .filter((r) => active === "All" || r.categories.includes(active))
      .filter(
        (r) =>
          !q ||
          r.title.toLowerCase().includes(q) ||
          r.categories.some((c) => c.toLowerCase().includes(q)),
      );
  }, [galleryItems, active, query]);

  // Re-runs when the filtered list changes so newly mounted tiles get revealed too
  useEffect(() => {
    const els = ref.current?.querySelectorAll("[data-reveal]:not(.is-visible)");
    if (!els?.length) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.1 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  return (
    <section ref={ref} className="bg-white py-16 w-full">
      <div className={wrapper}>
        {/* Filters */}
        <div
          data-reveal
          className="flex flex-col gap-4 md:flex-row md:flex-wrap md:items-center"
        >
          <div className="relative w-full md:w-[220px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#00000066]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search gallery..."
              className="w-full rounded-full border border-[#E9E4DF] bg-white py-2 pl-9 pr-4 text-xs text-[#222222] outline-none transition-colors placeholder:text-[#00000066] focus:border-[#F68B1F]"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setActive(c)}
                className={`rounded-full border px-4 py-1.5 text-[11px] font-medium transition-colors duration-200 ${
                  active === c
                    ? "border-[#F68B1F] bg-[#F68B1F] text-white"
                    : "border-[#E9E4DF] bg-white text-[#222222] hover:border-[#F68B1F] hover:text-[#F68B1F]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 border-t border-[#E9E4DF]" />

        {/* Masonry Gallery */}
        <div className="mt-8">
          {items.length ? (
            <Masonry
              breakpointCols={breakpointColumns}
              className="my-masonry-grid -ml-3 sm:-ml-4"
              columnClassName="my-masonry-grid_column pl-3 sm:pl-4"
            >
              {items.map((it) => (
                <div key={it.id} className="mb-3 sm:mb-4 w-full">
                  <div className="group relative w-full overflow-hidden rounded-xl">
                    <Image
                      src={src(it.img)}
                      alt={it.title}
                      width={800}
                      height={600}
                      sizes="(max-width: 480px) 50vw, (max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw"
                      loading="lazy"
                      unoptimized
                      onLoad={(e) => {
                        e.currentTarget.parentElement?.parentElement
                          ?.offsetHeight;
                      }}
                      className="block h-auto w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </div>
              ))}
            </Masonry>
          ) : (
            <p className="py-20 text-center text-sm text-[#00000080]">
              No images match your search.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default GalleryGrid;
