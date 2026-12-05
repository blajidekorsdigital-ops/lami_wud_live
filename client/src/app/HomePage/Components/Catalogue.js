"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Download } from "lucide-react";
import Img from "@/assets/HomeImages/Wood.webp";
import EnquiryModal from "@/components/EnquiryModal";

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

const defaultItems = [
  "100+ Premium Designs",
  "Specifications Guide",
  "Colour Options",
  "Thickness Chart",
  "Applications",
];

const Catalogue = ({
  year = 2025,
  eyebrow,
  heading = "Download Our Complete",
  highlight = "Product Catalogue",
  description,

  primaryText = "Download Catalogue",
  primaryHref = "/catalogue",

  secondaryText = "Request Samples",
  secondaryHref = "/contact-us",

  items = defaultItems,
  showPreview = true,
  sectionBg = "#F8F6F2",
}) => {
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
      <section
        ref={ref}
        style={{ backgroundColor: sectionBg }}
        className="py-16 w-full"
      >
        <div className={wrapper}>
          <div
            data-reveal
            className="relative overflow-hidden rounded-3xl bg-[#5A302F] px-6 py-12 sm:px-12 lg:px-16 lg:py-16"
          >
            {/* Decorative circles */}
            <span className="pointer-events-none absolute -top-28 -right-16 h-80 w-80 rounded-full bg-[#F68B1F14]" />
            <span className="pointer-events-none absolute -bottom-32 right-1/4 h-72 w-72 rounded-full bg-[#F68B1F14]" />

            <div
              className={`relative grid grid-cols-1 ${
                showPreview ? "lg:grid-cols-[1.3fr_1fr]" : "lg:grid-cols-1"
              } items-center gap-12 lg:gap-8`}
            >
              {/* Text Content */}
              <div className="max-w-[620px]">
                <div className="flex items-center gap-3 mb-4">
                  <span className="h-px w-7 bg-[#F68B1F]" />

                  <span className="text-xs font-semibold uppercase tracking-widest text-[#F68B1F]">
                    {eyebrow || `Product Catalogue ${year}`}
                  </span>
                </div>

                <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-white">
                  {heading}

                  <span className="block text-[#F68B1F]">{highlight}</span>
                </h2>

                <p className="mt-5 text-sm sm:text-base font-normal leading-relaxed text-white/70 max-w-[520px]">
                  {description}
                </p>

                {/* Buttons */}
                <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                  {primaryText?.toLowerCase().includes("download catalogue") ||
                  primaryHref === "/catalogue" ? (
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(true)}
                      className="inline-flex items-center justify-center gap-2 bg-[#F68B1F]/90 hover:bg-[#F68B1F] text-white text-sm font-medium tracking-wide px-7 py-3.5 rounded-lg transition-colors duration-200 whitespace-nowrap cursor-pointer"
                    >
                      <Download size={16} />
                      {primaryText}
                    </button>
                  ) : (
                    <Link
                      href={primaryHref}
                      className="inline-flex items-center justify-center gap-2 bg-[#F68B1F]/90 hover:bg-[#F68B1F] text-white text-sm font-medium tracking-wide px-7 py-3.5 rounded-lg transition-colors duration-200 whitespace-nowrap"
                    >
                      <Download size={16} />
                      {primaryText}
                    </Link>
                  )}

                  <Link
                    href={secondaryHref}
                    className="text-center border border-white/30 bg-white/10 backdrop-blur-sm text-white hover:bg-white hover:text-[#3A2624] text-sm font-medium tracking-wide px-7 py-3.5 rounded-lg transition-colors duration-200 whitespace-nowrap"
                  >
                    {secondaryText}
                  </Link>
                </div>
              </div>

              {/* Catalogue Preview */}
              {showPreview && (
                <div className="hidden md:flex justify-center lg:justify-end lg:pr-6">
                  <div className="w-[250px] lg:w-[260px] -rotate-[4deg] hover:rotate-0 transition-transform duration-500 overflow-hidden rounded-2xl bg-white shadow-2xl">
                    <div
                      className="h-[130px] bg-cover bg-center flex flex-col items-center justify-center text-white"
                      style={{
                        backgroundImage: `url(${Img.src})`,
                      }}
                    >
                      <p className="text-xl font-light tracking-wide">
                        Lamiwud
                      </p>

                      <p className="mt-1 text-[10px] tracking-[0.25em] uppercase text-white">
                        {year} Collection
                      </p>
                    </div>

                    <ul className="space-y-3 px-5 py-5">
                      {items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 text-[11px] text-[#444444]"
                        >
                          <span className="h-1 w-1 rounded-full bg-[#F68B1F]" />
                          {item}
                        </li>
                      ))}
                    </ul>

                    <div className="h-4" />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Catalogue Enquiry Modal */}
      <EnquiryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
};

export default Catalogue;
