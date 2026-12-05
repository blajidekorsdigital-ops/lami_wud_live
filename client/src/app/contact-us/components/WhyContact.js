"use client";
import { ClipboardList, Factory, Palette, Star, Truck, Zap } from "lucide-react";
import React, { useEffect, useRef } from "react";

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

const reasons = [
  {
    icon: Factory,
    title: "Manufacturing Expertise",
    text: "Manufactured in Chennai with modern machinery, skilled craftsmanship, and multi-stage quality control on every board.",
  },
  {
    icon: ClipboardList,
    title: "Product Guidance",
    text: "Our team provides expert recommendations for grade, thickness, finish, and colour selection for your specific project.",
  },
  {
    icon: Palette,
    title: "Custom Solutions",
    text: "Choose your preferred colour, thickness, and finish. We manufacture according to your project requirements.",
  },
  {
    icon: Zap,
    title: "Fast Response",
    text: "Get quick assistance for quotations, product samples, catalogue requests, and order processing.",
  },
  {
    icon: Truck,
    title: "Tamil Nadu Delivery",
    text: "Reliable dispatch and delivery across all major cities and districts throughout Tamil Nadu.",
  },
  {
    icon: Star,
    title: "100+ Design Options",
    text: "Explore an extensive collection of colours, grains, textures, and finishes for residential, commercial, and architectural projects.",
  },
];

const WhyContact = () => {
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
        <div className="mx-auto max-w-[620px] text-center">
          <h2
            data-reveal
            className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-[#222222]"
          >
            Why Contact <span className="text-[#F68B1F]">LAMIWUD?</span>
          </h2>
          <p
            data-reveal
            style={{ "--d": "80ms" }}
            className="mx-auto mt-5 max-w-[480px] text-sm sm:text-base font-normal leading-relaxed text-[#00000080]"
          >
            We&apos;re not just a supplier — we&apos;re a manufacturing partner
            committed to your project&apos;s success.
          </p>
        </div>

        <div className="mt-12 md:mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <div
              key={r.title}
              data-reveal
              style={{ "--d": `${(i % 3) * 80 + Math.floor(i / 3) * 60}ms` }}
            >
              <div className="h-full rounded-2xl border border-[#E9E4DF] bg-[#F7F5F1] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#F68B1F]/40 hover:shadow-lg">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FEF0DC]">
                  <r.icon
                    size={22}
                    strokeWidth={1.8}
                    className="text-[#F68B1F]"
                  />
                </span>
                <p className="mt-5 text-base font-semibold text-[#222222]">
                  {r.title}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#00000080]">
                  {r.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyContact;
