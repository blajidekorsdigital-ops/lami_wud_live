"use client";
import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { Award, Layers, PackageCheck, Palette, Ruler, ShieldCheck, SlidersHorizontal } from "lucide-react";
import { BsScrewdriver } from "react-icons/bs";

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

const cards = [
  {
    icon: Layers,
    title: "100% Wood Base",
    text: "Premium wood-based prelam boards designed for modern furniture.",
  },
  {
    icon: PackageCheck,
    title: "Ready-to-Install",
    text: "Factory-finished boards that reduce processing time and improve productivity.",
  },
  {
    icon: Award,
    title: "Superior Quality",
    text: "Consistent finishes and reliable performance across every board.",
  },
  {
    icon: Palette,
    title: "Premium Decor Collection",
    text: "Choose from woodgrains, solids, marble, and textured finishes.",
  },
  {
    icon: BsScrewdriver,
    title: "Excellent Screw Holding",
    text: "Engineered for strong fastening and durable furniture construction.",
  },
  {
    icon: Ruler,
    title: "Dimensional Stability",
    text: "Maintains shape and performance even with long-term use.",
  },
  {
    icon: ShieldCheck,
    title: "Termite & Borer Resistant",
    text: "Built to provide long-lasting protection for furniture.",
  },
  {
    icon: SlidersHorizontal,
    title: "Multiple Thickness Options",
    text: "Available in various thicknesses to suit different furniture applications.",
  },
];

const WhyChooseUs = () => {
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
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.5fr] lg:gap-8 xl:gap-10 items-start">
          {/* Left (sticky on desktop) */}
          <div className="lg:sticky lg:top-28">
            <div data-reveal className="flex items-center gap-3 mb-4">
              <span className="h-px w-7 bg-[#F68B1F]" />
              <span className="text-xs font-semibold uppercase tracking-widest text-[#F68B1F]">
                WHY LAMIWUD
              </span>
            </div>

            <h2
              data-reveal
              style={{ "--d": "80ms" }}
              className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-[#222222]"
            >
              Manufacturing
              <span className="block text-[#F68B1F]">Excellence.</span>
              <span className="block">Built Into Every Board</span>
            </h2>

            <p
              data-reveal
              style={{ "--d": "160ms" }}
              className="mt-6 max-w-[460px] text-sm sm:text-base font-normal leading-relaxed text-[#00000099]"
            >
              Every LAMIWUD board is crafted with precision manufacturing and
              premium materials to ensure consistent quality, superior
              performance, and lasting beauty.
            </p>

            <div data-reveal style={{ "--d": "240ms" }} className="mt-8">
              <Link
                href="/contact-us"
                className="inline-block bg-[#F68B1F]/90 hover:bg-[#F68B1F] text-white text-sm font-medium tracking-wide px-7 py-3.5 rounded-lg transition-colors duration-200 whitespace-nowrap"
              >
                Get a Quote →
              </Link>
            </div>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {cards.map((c, i) => (
              <div
                key={c.title}
                data-reveal
                style={{ "--d": `${(i % 2) * 80 + Math.floor(i / 2) * 60}ms` }}
              >
                <div className="h-full rounded-2xl border border-[#E9E4DF] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#F68B1F]/40 hover:shadow-lg">
                  <c.icon
                    size={26}
                    strokeWidth={1.8}
                    className="text-[#F68B1F]"
                  />
                  <p className="mt-5 text-base font-semibold text-[#222222]">
                    {c.title}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#00000080]">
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

export default WhyChooseUs;
