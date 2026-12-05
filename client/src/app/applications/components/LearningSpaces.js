"use client";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { cloudinary } from "@/assets/Cloudinary";
const EduImg = cloudinary.applications.builtSpace;

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

const spaces = [
  {
    title: "Classrooms",
    text: "Desks and computer tables designed for learning environments.",
  },
  {
    title: "Storage",
    text: "Functional storage solutions for classrooms and institutions.",
  },
  {
    title: "Boards & Learning Spaces",
    text: "Support learning environments with dedicated board solutions.",
  },
//   {
//     title: "Laboratories",
//     text: "Lab benches and storage solutions that meet the demands of scientific and technical work environments.",
//   },
//   {
//     title: "Administrative Offices",
//     text: "Staff desks, filing systems, and meeting furniture for institutional offices where reliability matters most.",
//   },
//   {
//     title: "Auditoriums",
//     text: "Seating structures, stage panels, and acoustic wall systems for school and college auditoria.",
//   },
];

const LearningSpaces = () => {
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
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-10 xl:gap-16 items-start">
          {/* Left */}
          <div className="order-2 lg:order-1">
            <h2
              data-reveal
              className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-[#222222]"
            >
              DESIGNED FOR
              <span className="block text-[#F68B1F]">Learning Spaces</span>
            </h2>

            <p
              data-reveal
              style={{ "--d": "80ms" }}
              className="mt-6 max-w-[620px] text-sm sm:text-base font-normal leading-relaxed text-[#00000099]"
            >
              Built for Everyday Learning - Schools and colleges need furniture that supports everyday use
              while keeping classrooms organised and functional.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {spaces.map((s, i) => (
                <div
                  key={s.title}
                  data-reveal
                  style={{
                    "--d": `${(i % 2) * 80 + Math.floor(i / 2) * 60}ms`,
                  }}
                >
                  <div className="h-full rounded-xl border border-[#E9E4DF] bg-[#F7F5F1] p-4 sm:p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#F68B1F]/40 hover:shadow-md">
                    <p className="text-sm font-semibold text-[#222222]">
                      {s.title}
                    </p>
                    <p className="mt-2 text-[13px] leading-relaxed text-[#00000099]">
                      {s.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right */}
          <div
            data-reveal
            style={{ "--d": "120ms" }}
            className="order-1 lg:order-2 lg:sticky lg:top-28"
          >
            <div className="relative aspect-[4/3] lg:aspect-[4/3.2] w-full overflow-hidden rounded-2xl">
              <Image
                src={EduImg}
                alt="Library with reading chair"
                fill
                sizes="(min-width:1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>

            <div className="mt-4 flex items-center gap-4 rounded-xl bg-[#3A2624] px-5 py-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#5A302F] text-xl">
                📚
              </span>
              <div className="min-w-0">
                <p className="text-base font-normal text-white">
                  Recommended for Educational
                </p>
                <p className="mt-0.5 text-[12px] text-white/60">
                  Desks | Computer Tables | Storage Cabinets | Green Chalk Boards | White Marker Boards
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LearningSpaces;
