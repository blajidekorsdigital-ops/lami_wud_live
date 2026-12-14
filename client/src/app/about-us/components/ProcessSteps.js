"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { cloudinary } from "@/assets/Cloudinary";
const Img1 = cloudinary.about.wood;
const Img2 = cloudinary.about.paper;
const Img3 = cloudinary.about.precision;
const Img4 = cloudinary.about.surface;
const Img5 = cloudinary.about.quality;
const Img6 = cloudinary.about.pack;

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

const steps = [
  {
    no: "01",
    title: "Wood-Based Core",
    text: "Selecting the right wood-based board for each application.",
    image: Img1,
  },
  {
    no: "02",
    title: "Decor Paper and Resin Preparation",
    text: "Preparing decor papers with Melamine and Urea Resin.",
    image: Img2,
  },
  {
    no: "03",
    title: "Precision Prelamination",
    text: "Bonding the decorative surface under controlled pressure and temperature.",
    image: Img3,
  },
  {
    no: "04",
    title: "Surface Finishing",
    text: "Bringing the chosen decor, colour, grain and texture to life.",
    image: Img4,
  },
  {
    no: "05",
    title: "Quality Inspection",
    text: "Checking appearance, finish, colour consistency and overall quality.",
    image: Img5,
  },
  {
    no: "06",
    title: "Ready for Packing and Delivery",
    text: "Packing finished boards safely for furniture and interior applications.",
    image: Img6,
  },
];

const ProcessSteps = () => {
  const ref = useRef(null);
  const [active, setActive] = useState(0);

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

  const current = steps[active];

  return (
    <section ref={ref} className="bg-[#F8F6F2] py-16 w-full">
      <div className={wrapper}>
        {/* Heading */}
        <div className="mx-auto max-w-[700px] text-center">
          <h2
            data-reveal
            className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-[#222222]"
          >
            MANUFACTURING <span className="text-[#F68B1F]">PROCESS</span>
          </h2>
          <p
            data-reveal
            style={{ "--d": "80ms" }}
            className="mx-auto mt-5 max-w-[520px] text-sm sm:text-base font-normal leading-relaxed text-[#00000080]"
          >
            From core material selection to the finished surface, we focus on
            every important detail to deliver quality prelaminated boards ready
            for their intended applications.
          </p>
          <h3
            data-reveal
            style={{ "--d": "120ms" }}
            className="mt-6 text-xl sm:text-2xl font-semibold text-[#222222]"
          >
            How LAMIWUD Boards Come Together
          </h3>
        </div>

        <div className="mt-10 md:mt-14 grid grid-cols-1 lg:grid-cols-[0.9fr_1.25fr] gap-6 lg:gap-8 xl:gap-10 items-start">
          {/* Step list */}
          <div
            data-reveal
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 lg:gap-2"
          >
            {steps.map((s, i) => {
              const isActive = active === i;
              return (
                <button
                  key={s.no}
                  type="button"
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  className={`flex items-start gap-4 rounded-xl border p-4 text-left transition-all duration-300 ${
                    isActive
                      ? "border-[#F68B1F] bg-white shadow-md"
                      : "border-transparent hover:bg-white/60"
                  }`}
                >
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border text-sm font-medium transition-colors duration-300 ${
                      isActive
                        ? "border-[#F68B1F] bg-[#F68B1F] text-white"
                        : "border-[#E9E4DF] bg-white text-[#5A302F]"
                    }`}
                  >
                    {s.no}
                  </span>
                  <span className="min-w-0 pt-0.5">
                    <span
                      className={`block text-sm font-semibold ${
                        isActive ? "text-[#222222]" : "text-[#00000080]"
                      }`}
                    >
                      {s.title}
                    </span>
                    {/* description visible on active, desktop only (card shows it too) */}
                    <span
                      className={`mt-1 text-[13px] leading-relaxed text-[#00000099] lg:block ${
                        isActive ? "block" : "hidden"
                      } ${isActive ? "" : "lg:hidden"}`}
                    >
                      {isActive ? s.text : ""}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Preview card */}
          <div
            data-reveal
            style={{ "--d": "120ms" }}
            className="overflow-hidden rounded-2xl border border-[#E9E4DF] bg-white shadow-[0_10px_40px_rgba(0,0,0,0.06)]"
          >
            <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden">
              <Image
                key={current.no}
                src={current.image}
                alt={`LAMIWUD manufacturing process - ${current.title}`}
                fill
                sizes="(min-width:1024px) 55vw, 100vw"
                className="object-cover animate-[fadeIn_0.7s_cubic-bezier(0.22,1,0.36,1)]"
              />
            </div>
            <div
              key={current.no}
              className="p-5 sm:p-7 animate-[contentFade_0.5s_ease-out]"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FEF0DC] text-sm font-medium text-[#F68B1F]">
                  {current.no}
                </span>
                <p className="text-lg sm:text-xl font-normal text-[#222222]">
                  {current.title}
                </p>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#00000099]">
                {current.text}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(1.03);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style> */}
    </section>
  );
};

export default ProcessSteps;
