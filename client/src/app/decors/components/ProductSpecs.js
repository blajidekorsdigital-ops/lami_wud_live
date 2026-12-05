"use client";
import React, { useEffect, useRef } from "react";

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

const specs = [
  {
    label: "MDF – Thickness Options",
    value: "3mm · 5mm · 8mm · 11mm · 17mm · 18mm · 25mm",
  },
  {
    label: "Particle Board – Thickness",
    value: "9mm · 11mm · 15mm · 17mm · 18mm · 25mm",
  },
  {
    label: "HMR Board – Thickness",
    value: "17mm · 18mm · 25mm",
  },
  {
    label: "MDF – Available Sizes",
    value: "8 × 6 ft · 8 × 4 ft",
  },
  {
    label: "Particle Board – Available Sizes",
    value: "9 × 6 ft · 8 × 6 ft · 8 × 4 ft",
  },
  {
    label: "HMR Board – Available Sizes",
    value: "8 × 4 ft",
  },
  {
    label: "Available Finishes",
    value: "Matte · Suede · Ciffon",
  },
  {
    label: "Textures",
    value: "Boxy · 3D",
  },
  {
    label: "Core Materials",
    value: "MDF · Particle Board · HMR Board",
  },
];

const ProductSpecs = () => {
  const ref = useRef(null);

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
    <section ref={ref} className="bg-[#F8F6F2] border-t py-16 w-full">
      <div className={wrapper}>
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-12 xl:gap-20 items-center">
          {/* Left */}
          <div>
            <div data-reveal className="flex items-center gap-3 mb-4">
              <span className="h-px w-7 bg-[#F68B1F]" />
              <span className="text-xs font-semibold uppercase tracking-widest text-[#F68B1F]">
                PRODUCT SPECIFICATIONS
              </span>
            </div>

            <h2
              data-reveal
              style={{ "--d": "80ms" }}
              className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-[#222222]"
            >
              The Right
              <span className="block text-[#F68B1F]">
                Specifications for Every Design.
              </span>
            </h2>

            <p
              data-reveal
              style={{ "--d": "160ms" }}
              className="mt-6 max-w-[520px] text-sm sm:text-base font-normal leading-relaxed text-[#00000099]"
            >
              Explore Lamiwud&apos;s range of prelaminated MDF, Particle Boards,
              HMR Boards and HDHMR Boards available in multiple sizes and
              thicknesses to suit diverse furniture and interior applications.
            </p>

            {/* <div data-reveal style={{ "--d": "240ms" }} className="mt-8">
              <a
                href={brochureUrl}
                download
                className="inline-block bg-[#F68B1F]/90 hover:bg-[#F68B1F] text-white text-sm font-medium tracking-wide px-7 py-3.5 rounded-lg transition-colors duration-200 whitespace-nowrap"
              >
                Download Full Specifications
              </a>
            </div> */}
          </div>

          {/* Spec cards */}
          <div className="grid grid-cols-1 min-[480px]:grid-cols-2 gap-3 sm:gap-4">
            {specs.map((s, i) => (
              <div
                key={s.label}
                data-reveal
                style={{ "--d": `${(i % 2) * 80 + Math.floor(i / 2) * 60}ms` }}
              >
                <div className="h-full rounded-xl border border-[#E9E4DF] px-5 py-4 sm:px-6 sm:py-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#F68B1F]/40 hover:shadow-lg">
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-[#F68B1F]">
                    {s.label}
                  </p>
                  <p className="mt-2.5 text-sm font-medium leading-snug text-[#222222]">
                    {s.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductSpecs;