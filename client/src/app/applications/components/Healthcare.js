"use client";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { cloudinary } from "@/assets/Cloudinary";
const HospitalImg1 = cloudinary.applications.healthcareOne;
const HospitalImg2 = cloudinary.applications.healthcareTwo;

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

const items = [
  {
    title: "Home",
    text: "Kitchens, Wardrobes, Cots, TV Units, Wall Panels, Shoe Racks and Carcasses.",
  },
  {
    title: "Office",
    text: "Workstations, Storage Units, Filing Cabinets, and Conference Tables and Wall Panels.",
  },
  {
    title: "Education",
    text: "Desks, Computer Tables, Storage Cabinets, Chalk Boards, and Marker Boards.",
  },
//   {
//     title: "Waiting Areas",
//     text: "Seating structures and display units for patient areas where comfort and hygiene meet good design.",
//   },
//   {
//     title: "Administrative Spaces",
//     text: "Office furniture for medical management teams working in high-activity environments.",
//   },
//   {
//     title: "Medical Furniture",
//     text: "Bedside units, storage trolleys, and cabinet systems manufactured to withstand intensive daily use.",
//   },
];

const Healthcare = () => {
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
    <section ref={ref} className="bg-[#F8F6F2] py-16 w-full">
      <div className={wrapper}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 xl:gap-20 items-center">
          {/* Images */}
          <div
            data-reveal
            className="grid grid-cols-2 lg:grid-cols-1 gap-3 lg:gap-4"
          >
            {[HospitalImg1, HospitalImg2].map((img, i) => (
              <div
                key={i}
                className="relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-[3/2] w-full overflow-hidden rounded-2xl"
              >
                <Image
                  src={img}
                  alt="Healthcare interior"
                  fill
                  sizes="(min-width:1024px) 50vw, 50vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>

          {/* Content */}
          <div>
            <div data-reveal className="flex items-center gap-3 mb-4">
              <span className="h-px w-7 bg-[#F68B1F]" />
              <span className="text-xs font-semibold uppercase tracking-widest text-[#F68B1F]">
                APPLICATIONS / USE CASES
              </span>
            </div>

            <h2
              data-reveal
              style={{ "--d": "80ms" }}
              className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-[#222222]"
            >
              From Everyday Furniture to
              <span className="block text-[#F68B1F]">Complete Interiors</span>
            </h2>

            <p
              data-reveal
              style={{ "--d": "160ms" }}
              className="mt-6 max-w-[600px] text-sm sm:text-base font-normal leading-relaxed text-[#00000099]"
            >
              LAMIWUD boards can be used across a wide range of furniture
              requirements.
            </p>

            <div className="mt-8 space-y-3">
              {items.map((it, i) => (
                <div
                  key={it.title}
                  data-reveal
                  style={{ "--d": `${200 + i * 60}ms` }}
                  className="flex items-start gap-3.5 rounded-xl border border-[#E9E4DF] bg-white px-4 py-3.5 sm:px-5 transition-all duration-300 hover:border-[#F68B1F]/40 hover:shadow-md"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F68B1F]" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#222222]">
                      {it.title}
                    </p>
                    <p className="mt-1 text-[13px] leading-relaxed text-[#00000099]">
                      {it.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Healthcare;
