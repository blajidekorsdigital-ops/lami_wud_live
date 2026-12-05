"use client";
import React, { useEffect, useRef, useState } from "react";

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

const steps = [
  {
    no: "01",
    title: "Premium Core Material Selection",
    text: "Selecting quality core materials for strong boards.",
  },
  {
    no: "02",
    title: "Decor Paper Preparation",
    text: "Preparing decorative papers in different designs and colours.",
  },
  {
    no: "03",
    title: "Melamine + Urea Resin Preparation",
    text: "Preparing resin for strong bonding and protection.",
  },
  {
    no: "04",
    title: "Decorative Prelamination",
    text: "Applying decorative paper to the core board.",
  },
  {
    no: "05",
    title: "Quality Inspection",
    text: "Checking every board for quality and finish.",
  },
  {
    no: "06",
    title: "Packing & Distribution",
    text: "Packing boards safely for delivery.",
  },
  {
    no: "07",
    title: "Installed in Beautiful Spaces",
    text: "Creating beautiful spaces with LAMIWUD boards.",
  },
];

const Manufacturing = () => {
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

  return (
    <section ref={ref} className="bg-[#F8F6F2] py-16 w-full">
      <div className={wrapper}>
        {/* Heading */}
        <div className="mx-auto max-w-[760px] text-center">
          <h2
            data-reveal
            className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-[#222222]"
          >
            From Wood Base{" "}
            <span className="text-[#F68B1F]">To Beautiful Interiors</span>
          </h2>
          <p
            data-reveal
            style={{ "--d": "80ms" }}
            className="mx-auto mt-5 max-w-[580px] text-sm sm:text-base font-normal leading-relaxed text-[#00000080]"
          >
            20% of our raw materials are sourced from premium Bengaluru
            suppliers - the rest are locally procured with rigorous quality
            standards.
          </p>
        </div>

        {/* Steps */}
        <div className="relative mt-8 md:mt-12">
          {/* connector line (desktop) */}
          <div className="pointer-events-none absolute left-[7.14%] right-[7.14%] top-7 hidden h-px bg-gradient-to-r from-[#F68B1F] via-[#F68B1F]/50 to-[#E9E4DF] xl:block" />

          <div className="grid grid-cols-1 gap-y-8 md:grid-cols-4 md:gap-x-4 md:gap-y-12 xl:grid-cols-7">
            {steps.map((s, i) => (
              <div
                key={s.no}
                data-reveal
                style={{ "--d": `${i * 80}ms` }}
                onMouseEnter={() => setActive(i)}
                onClick={() => setActive(i)}
                className="relative z-10 flex cursor-pointer flex-col items-center text-center"
              >
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-full border text-base font-medium shadow-md transition-all duration-300 ${
                    active === i
                      ? "scale-110 border-[#F68B1F] bg-[#F68B1F] text-white"
                      : "border-[#E9E4DF] bg-white text-[#5A302F]"
                  }`}
                >
                  {s.no}
                </div>
                <p className="mt-5 text-sm font-semibold text-[#222222]">
                  {s.title}
                </p>
                <p className="mt-2 max-w-[190px] text-[13px] leading-relaxed text-[#00000080]">
                  {s.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Manufacturing;
