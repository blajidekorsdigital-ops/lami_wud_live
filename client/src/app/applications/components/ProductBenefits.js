"use client";
import { Dumbbell, Palette, Ruler, Sparkles } from "lucide-react";
import React, { useEffect, useRef } from "react";

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

const benefits = [
  {
    icon: Dumbbell,
    title: "How to Choose the Right Board",
    text: "Understand the factors that matter before selecting your board.",
  },
  {
    icon: Sparkles,
    title: "MDF vs Particle Board vs HMR",
    text: "Compare the different board options and their applications.",
  },
  {
    icon: Palette,
    title: "Which Board is Right for Your Kitchen?",
    text: "Understand why board selection matters in kitchen furniture.",
  },
  {
    icon: Ruler,
    title: "Understanding Board Thickness",
    text: "Choose the appropriate thickness for your furniture requirement.",
  },
  //   { icon: "🧹", title: "Easy Maintenance", text: "Smooth sealed surfaces that clean easily and resist staining in day-to-day use." },
  //   { icon: "🏛️", title: "Elegant Appearance", text: "Natural wood aesthetics that elevate every interior from residential to architectural scale." },
  //   { icon: "⚡", title: "Fast Processing", text: "Orders processed and dispatched within 2–3 working days, consistently." },
  //   { icon: "📍", title: "Made in Chennai", text: "Manufactured locally with quality materials, supporting Tamil Nadu's interior industry." },
  //   { icon: "🚚", title: "Tamil Nadu Delivery", text: "Reliable supply network covering all major cities and districts across Tamil Nadu." },
];

const ProductBenefits = () => {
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
    <section ref={ref} className="bg-[#F8F6F2] pt-16 w-full">
      <div className={wrapper}>
        <div className="text-center">
          <div
            data-reveal
            className="flex items-center justify-center gap-3 mb-4"
          >
            <span className="h-px w-7 bg-[#F68B1F]" />
            <span className="text-xs font-semibold uppercase tracking-widest text-[#F68B1F]">
              Product Benefits
            </span>
            <span className="h-px w-7 bg-[#F68B1F]" />
          </div>

          <h2
            data-reveal
            style={{ "--d": "80ms" }}
            className="mx-auto max-w-[900px] text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-[#222222]"
          >
            Make the Right Choice{" "}
            <span className="text-[#F68B1F]">Before You Build</span>
          </h2>
        </div>

        <div className="mt-12 md:mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b, i) => (
            <div
              key={b.title}
              data-reveal
              style={{ "--d": `${(i % 3) * 80 + Math.floor(i / 3) * 60}ms` }}
              className={i === benefits.length - 1 ? "lg:col-start-2" : ""}
            >
              <div className="h-full rounded-2xl border border-[#E9E4DF] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#F68B1F]/40 hover:shadow-lg">
                <b.icon
                  size={26}
                  strokeWidth={1.7}
                  className="text-[#F68B1F]"
                />
                <p className="mt-5 text-base font-medium text-[#222222]">
                  {b.title}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#00000080]">
                  {b.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductBenefits;
