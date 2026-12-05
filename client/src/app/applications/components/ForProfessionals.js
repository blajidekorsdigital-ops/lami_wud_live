"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

const choices = [
  "100% Woodbase Prelam Boards",
  "Multiple Board Options",
  "Multiple Thicknesses",
  "Wide Range of Designs & Finishes",
];

const benefits = [
  {
    title: "Superior Quality",
    text: "Boards designed for reliable furniture applications.",
  },
  {
    title: "Premium Finishes",
    text: "Bring a refined look to modern interiors.",
  },
  {
    title: "Termite & Borer Resistant",
    text: "Added protection for long-lasting furniture applications.",
  },
  {
    title: "Dimensional Stability",
    text: "Helps maintain consistency across furniture components.",
  },
  {
    title: "Screw Holding Strength",
    text: "Designed to support practical furniture construction.",
  },
  {
    title: "Ready-to-Install",
    text: "Pre-laminated surfaces help reduce additional finishing work.",
  },
];

const ForProfessionals = () => {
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
    <section ref={ref} className="bg-[#3A2624] py-16 lg:py-20 w-full">
      <div className={wrapper}>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-12 xl:gap-20 items-center">
          {/* Section 7 - Text */}
          <div>
            <div data-reveal className="flex items-center gap-3 mb-4">
              <span className="h-px w-7 bg-[#F68B1F]" />
              <span className="text-xs font-semibold uppercase tracking-widest text-[#F68B1F]">
                For Architects & Designers
              </span>
            </div>

            <h2
              data-reveal
              style={{ "--d": "80ms" }}
              className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-white"
            >
              More Choices.
              <span className="block text-[#F68B1F]">
                More Creative Freedom.
              </span>
            </h2>

            <p
              data-reveal
              style={{ "--d": "160ms" }}
              className="mt-6 max-w-[560px] text-sm sm:text-base font-normal leading-relaxed text-white/70"
            >
              Design your way with LAMIWUD’s extensive range of wood-based
              prelam boards, colours, textures and finishes. From natural
              woodgrains to statement finishes, choose a board that fits your
              design vision.
            </p>

            {/* Board Options */}
            <div
              data-reveal
              style={{ "--d": "220ms" }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-4 mt-8"
            >
              {choices.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <span className="mt-1.5 flex-shrink-0 h-2 w-2 rounded-full bg-[#F68B1F]" />
                  <p className="text-sm font-medium leading-relaxed text-white">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            <div data-reveal style={{ "--d": "360ms" }} className="mt-8">
              <Link
                href="/products"
                className="inline-block bg-[#F68B1F]/90 hover:bg-[#F68B1F] text-white text-sm font-medium tracking-wide px-7 py-3.5 rounded-lg transition-colors duration-200 whitespace-nowrap"
              >
                Explore Our Products →
              </Link>
            </div>
          </div>

          {/* Section 8 - Benefit Cards */}
          <div>
            <div data-reveal className="mb-4">
              {/* <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-7 bg-[#F68B1F]" />
                <span className="text-xs font-semibold uppercase tracking-widest text-[#F68B1F]">
                  Why LAMIWUD
                </span>
              </div> */}

              <h3 className="text-2xl md:text-3xl font-semibold leading-tight text-white">
                Why LAMIWUD for
                <span className="text-[#F68B1F]"> Every Space?</span>
              </h3>

              {/* <p className="mt-3 text-sm text-white/60">
                Performance That Fits the Application
              </p> */}
            </div>

            <div className="grid grid-cols-1 min-[480px]:grid-cols-2 gap-4">
              {benefits.map((item, i) => (
                <div
                  key={item.title}
                  data-reveal
                  style={{
                    "--d": `${(i % 2) * 80 + Math.floor(i / 2) * 60}ms`,
                  }}
                >
                  <div className="h-full rounded-xl border border-white/10 bg-white/[0.07] p-5 transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.12]">
                    <span className="block h-1.5 w-1.5 rounded-full bg-[#F68B1F]" />

                    <p className="mt-4 text-sm font-semibold text-white">
                      {item.title}
                    </p>

                    <p className="mt-2 text-[13px] leading-relaxed text-white/60">
                      {item.text}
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

export default ForProfessionals;
