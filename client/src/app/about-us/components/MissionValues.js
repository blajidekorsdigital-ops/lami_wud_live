"use client";
import {
  Leaf,
  Palette,
  ShieldCheck,
  Target,
  TrendingUp,
  Zap,
} from "lucide-react";
import React, { useEffect, useRef } from "react";

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

const values = [
  {
    icon: Target,
    title: "Quality First",
    text: "We focus on consistent board quality and reliable finishes across every project.",
  },
  {
    icon: Leaf,
    title: "Material Integrity",
    text: "Our 100% Woodbase Prelam Boards are designed around dependable wood-based materials and practical applications.",
  },
  {
    icon: Zap,
    title: "Ready-to-Install Convenience",
    text: "Pre-laminated surfaces help reduce finishing work and make furniture production more efficient.",
  },
  {
    icon: Palette,
    title: "Design Diversity",
    text: "With a wide range of decor designs, colours, woodgrains, and textures, designers have more possibilities to explore.",
  },
  {
    icon: ShieldCheck,
    title: "Practical Performance",
    text: "From screw holding and dimensional stability to application-specific performance, our boards are designed with real furniture requirements in mind.",
  },
  {
    icon: TrendingUp,
    title: "Continuous Improvement",
    text: "We continue to expand our product and decor range to meet changing furniture and interior design needs.",
  },
];

const MissionValues = () => {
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
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.5fr] lg:gap-8 xl:gap-12 items-start">
          {/* Left (sticky on desktop) */}
          <div className="lg:sticky lg:top-28">
            <div data-reveal className="flex items-center gap-3 mb-4">
              <span className="h-px w-7 bg-[#F68B1F]" />
              <span className="text-xs font-semibold uppercase tracking-widest text-[#F68B1F]">
                Mission &amp; Values
              </span>
            </div>

            <h2
              data-reveal
              style={{ "--d": "80ms" }}
              className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-[#222222]"
            >
              What Drives
              <span className="block text-[#F68B1F]">LAMIWUD</span>
            </h2>

            <p
              data-reveal
              style={{ "--d": "160ms" }}
              className="mt-6 max-w-[460px] text-sm sm:text-base font-normal leading-relaxed text-[#00000099]"
            >
              Our focus is simple: better boards, better processes, and better
              possibilities for furniture and interior projects.
            </p>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {values.map((v, i) => (
              <div
                key={v.title}
                data-reveal
                style={{ "--d": `${(i % 2) * 80 + Math.floor(i / 2) * 60}ms` }}
              >
                <div className="h-full rounded-2xl border border-[#E9E4DF] bg-[#F7F5F1] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#F68B1F]/40 hover:shadow-lg">
                  <v.icon
                    size={26}
                    strokeWidth={1.8}
                    className="text-[#F68B1F]"
                  />
                  <p className="mt-5 text-base font-semibold text-[#222222]">
                    {v.title}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#00000080]">
                    {v.text}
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

export default MissionValues;
