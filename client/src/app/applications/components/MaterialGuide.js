"use client";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { cloudinary } from "@/assets/Cloudinary";
const GuideImg = cloudinary.applications.materialGuide;

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

const factors = [
  { label: "Space Type", text: "Home, office, school or commercial furniture" },
  { label: "Usage", text: "Light-use to everyday furniture applications" },
  {
    label: "Moisture Exposure",
    text: "Choose the appropriate board for moisture-prone environments",
  },
  {
    label: "Design Requirement",
    text: "Select from a wide range of wood, colour and decorative finishes",
  },
];

const stats = [
  { value: "100+", label: "Designs" },
  { value: "3", label: "Categories" },
  { value: "6+", label: "Applications" },
  { value: "2–3 Day", label: "Processing" },
];

const MaterialGuide = () => {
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
    <section ref={ref} className="bg-white py-16 w-full">
      <div className={wrapper}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 xl:gap-20 items-center">
          {/* Text */}
          <div>
            <div data-reveal className="flex items-center gap-3 mb-4">
              <span className="h-px w-7 bg-[#F68B1F]" />
              <span className="text-xs font-semibold uppercase tracking-widest text-[#F68B1F]">
                Material Selection Guide
              </span>
            </div>

            <h2
              data-reveal
              style={{ "--d": "80ms" }}
              className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-[#222222]"
            >
              Every Project Has
              <span className="block text-[#F68B1F]">
                Different Requirements
              </span>
            </h2>

            <div
              data-reveal
              style={{ "--d": "160ms" }}
              className="mt-6 space-y-5"
            >
              <p className="max-w-[600px] text-sm sm:text-base font-normal leading-relaxed text-[#00000099]">
                The right board depends on how and where your furniture will be
                used. LAMIWUD offers MDF, Particle Board and HMR options to suit
                different furniture applications
              </p>
            </div>

            <div
              data-reveal
              style={{ "--d": "240ms" }}
              className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-[620px]"
            >
              {factors.map((f) => (
                <div
                  key={f.label}
                  className="rounded-xl border border-[#E9E4DF] bg-[#F7F5F1] px-4 py-3.5"
                >
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-[#F68B1F]">
                    {f.label}
                  </p>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-[#444444]">
                    {f.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Image + stats */}
          <div data-reveal style={{ "--d": "120ms" }} className="relative">
            <div className="relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-[7/8] w-full overflow-hidden rounded-2xl">
              <Image
                src={GuideImg}
                alt="Wood grain texture"
                fill
                sizes="(min-width:1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>

            <div className="absolute bottom-3 left-3 right-3 sm:bottom-5 sm:left-5 sm:right-5 rounded-xl bg-white/95 px-4 py-4 sm:px-5 shadow-lg backdrop-blur-sm">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-[#F68B1F]">
                LamiWud Coverage
              </p>
              <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4">
                {stats.map((s) => (
                  <div key={s.label}>
                    <p className="text-lg sm:text-xl font-normal text-[#222222] leading-none">
                      {s.value}
                    </p>
                    <p className="mt-1.5 text-[10px] text-[#00000080]">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MaterialGuide;
