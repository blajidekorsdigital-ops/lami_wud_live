"use client";
import { BookOpen, FileText, House, Palette, Ruler } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { cloudinary } from "@/assets/Cloudinary";
import EnquiryModal from "@/components/EnquiryModal";
const commonPdf = cloudinary.cataloguesPdf.allCatalogues.replace(
  "/upload/",
  "/upload/fl_attachment/",
);

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

// TODO: replace `file` with your real PDF paths/URLs
const downloads = [
  {
    icon: BookOpen,
    title: "Product Catalogue",
    text: "Explore Lamiwud's collection of designs, specifications, thickness options, and colour choices.",
    size: "4.2 MB",
    file: commonPdf,
  },
  {
    icon: Ruler,
    title: "Thickness Selection Guide",
    text: "Understand which board thickness is suitable for different furniture and interior applications.",
    size: "1.1 MB",
    file: commonPdf,
  },
  {
    icon: FileText,
    title: "Product Specifications",
    text: "Technical information covering product grades, board options, dimensions, and surface finishes.",
    size: "2.8 MB",
    file: commonPdf,
  },
  {
    icon: House,
    title: "Applications Guide",
    text: "Explore application-wise material recommendations for residential, commercial, office, and hospitality projects.",
    size: "1.9 MB",
    file: commonPdf,
  },
  {
    icon: Palette,
    title: "Interior Material Guide",
    text: "Discover wood tones, finishes, textures, and combinations for contemporary residential and commercial interiors.",
    size: "3.4 MB",
    file: commonPdf,
  },
];

const DownloadableGuides = () => {
  const ref = useRef(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const els = ref.current?.querySelectorAll("[data-reveal]");
    if (!els?.length) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <section ref={ref} className="border-b bg-white py-8 w-full">
        <div className={wrapper}>
          <div className="mx-auto text-center">
            <h2
              data-reveal
              className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-[#222222]"
            >
              Downloadable{" "}
              <span className="text-[#F68B1F]">Guides &amp; Catalogues</span>
            </h2>
            <p
              data-reveal
              style={{ "--d": "80ms" }}
              className="mx-auto mt-5 text-sm max-w-2xl sm:text-base font-normal leading-relaxed text-[#00000080]"
            >
              Everything you need to plan your project, from product
              specifications and thickness information to application guides and
              design inspiration.
            </p>
          </div>

          <div className="mt-12 md:mt-14 space-y-3 sm:space-y-4">
            {downloads.map((d, i) => (
              <div key={d.title} data-reveal style={{ "--d": `${i * 60}ms` }}>
                <div className="flex flex-col gap-4 rounded-2xl border border-[#E9E4DF] bg-white p-4 sm:p-5 transition-all duration-300 hover:border-[#F68B1F]/40 hover:shadow-lg md:flex-row md:items-center md:gap-5">
                  {/* Icon + text */}
                  <div className="flex min-w-0 flex-1 items-center gap-4 sm:gap-5">
                    <span className="flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-xl bg-[#FEF0DC] text-[#F68B1F]">
                      <d.icon size={26} strokeWidth={1.7} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-base font-medium text-[#222222]">
                        {d.title}
                      </p>
                      <p className="mt-1 text-[13px] leading-relaxed text-[#00000099]">
                        {d.text}
                      </p>
                    </div>
                  </div>

                  {/* Size + actions */}
                  {/* Size + actions */}
                  <div className="flex flex-wrap items-center gap-3 md:shrink-0">
                    <span className="rounded-full border border-[#E9E4DF] bg-[#F7F5F1] px-3.5 py-1.5 text-[11px] text-[#00000099] whitespace-nowrap">
                      PDF · {d.size}
                    </span>

                    {/* Download PDF */}
                    {/* Download PDF */}
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(true)}
                      className="rounded-lg bg-[#F68B1F]/90 px-5 py-2.5 text-xs font-medium tracking-wide text-white whitespace-nowrap transition-colors duration-200 hover:bg-[#F68B1F] inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      Download PDF
                    </button>

                    {/* View PDF in new tab */}
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(true)}
                      className="rounded-lg border border-[#E9E4DF] bg-white px-5 py-2.5 text-xs font-medium tracking-wide text-[#222222] whitespace-nowrap transition-colors duration-200 hover:border-[#F68B1F] hover:text-[#F68B1F] cursor-pointer"
                    >
                      View
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EnquiryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
};

export default DownloadableGuides;
