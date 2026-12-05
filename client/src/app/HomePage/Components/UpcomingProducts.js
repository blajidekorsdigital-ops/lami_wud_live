"use client";
import { Layers, Package, Palette, ShieldCheck } from "lucide-react";
import React, { useEffect, useRef } from "react";

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

const upcoming = [
  {
    icon: Layers,
    title: "MDF Board",
    text: "Smooth Finish, Premium Furniture",
  },
  {
    icon: Package,
    title: "Particle Board",
    text: "Lightweight, Cost Effective",
  },
  {
    icon: ShieldCheck,
    title: "HMR Board",
    text: "Moisture Resistant, Kitchen Ready",
  },
  {
    icon: Palette,
    title: "Decorative Finishes",
    text: "100+ Premium Decor Designs",
  },
];

const UpcomingProducts = () => {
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
            Explore Our{" "}
            <span className="text-[#F68B1F]">Premium Collection</span>
          </h2>
          <p
            data-reveal
            style={{ "--d": "80ms" }}
            className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-[#00000080]"
          >
            Discover a wide range of premium prelam boards available in elegant
            woodgrains, marble-inspired designs, solid colours, and textured
            finishes.
          </p>
        </div>

        <div className="mt-10 md:mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {upcoming.map((u, i) => (
            <div key={u.title} data-reveal style={{ "--d": `${i * 80}ms` }}>
              <div className="relative h-full rounded-2xl border border-[#E9E4DF] bg-[#F8F6F2] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                {/* <span className="absolute right-4 top-4 rounded-full border border-[#F68B1F]/40 bg-[#FEF0DC] px-2.5 py-0.5 text-[10px] font-semibold text-[#F68B1F]">
                  {u.year}
                </span> */}

                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FEF0DC]">
                  <u.icon
                    size={23}
                    strokeWidth={1.8}
                    className="text-[#F68B1F]"
                  />
                </span>

                {/* <p className="mt-5 text-[10px] font-semibold uppercase tracking-widest text-[#00000066]">
                  Coming Soon
                </p> */}
                <p className="mt-2 text-lg font-normal leading-snug text-[#222222]">
                  {u.title}
                </p>
                <p className="mt-3 text-[13px] leading-relaxed text-[#00000080]">
                  {u.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UpcomingProducts;
