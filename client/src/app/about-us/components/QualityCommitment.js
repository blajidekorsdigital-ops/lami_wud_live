"use client";
import React, { useEffect, useRef } from "react";

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

const checks = [
  {
    title: "Premium Surface Finish",
    text: "Designed for a clean and consistent appearance.",
  },
  {
    title: "Dimensional Stability",
    text: "Supports precise furniture construction.",
  },
  {
    title: "Strength & Screw Holding",
    text: "Designed for practical furniture assembly and everyday use.",
  },
  {
    title: "Termite & Borer Resistance",
    text: "Protection designed into applicable LAMIWUD board offerings.",
  },
];

const QualityCommitment = () => {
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
    <section ref={ref} className="bg-[#5A302F] py-16 w-full">
      <div className={wrapper}>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.25fr] gap-10 lg:gap-12 xl:gap-20 items-center">
          {/* Text */}
          <div>
            <div data-reveal className="flex items-center gap-3 mb-4">
              <span className="h-px w-7 bg-[#F68B1F]" />
              <span className="text-xs font-semibold uppercase tracking-widest text-[#F68B1F]">
                OUR QUALITY COMMITMENT
              </span>
            </div>

            <p
              data-reveal
              style={{ "--d": "80ms" }}
              className="text-3xl md:text-4xl lg:text-5xl font-normal leading-[1.2] text-white"
            >
              Every Board, Every
              <span className="block text-[#F68B1F]">Project</span>
            </p>

            <p
              data-reveal
              style={{ "--d": "160ms" }}
              className="mt-6 max-w-[520px] text-sm sm:text-base font-normal leading-relaxed text-white/70"
            >
              Quality isn&apos;t just about how a board looks. It is about how
              consistently it performs when it becomes part of furniture.
            </p>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {checks.map((c, i) => (
              <div
                key={c.title}
                data-reveal
                style={{ "--d": `${(i % 2) * 80 + Math.floor(i / 2) * 80}ms` }}
              >
                <div className="h-full rounded-xl border border-white/10 bg-white/[0.07] p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.12]">
                  <span className="block h-1.5 w-1.5 rounded-full bg-[#F68B1F]" />
                  <p className="mt-4 text-base font-semibold text-white">
                    {c.title}
                  </p>
                  <p className="mt-2 text-[13px] leading-relaxed text-white/60">
                    {c.text}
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

export default QualityCommitment;
