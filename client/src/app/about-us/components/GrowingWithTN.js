"use client";
import React, { useEffect, useRef } from "react";
import Link from "next/link";

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

const upcoming = [
  { title: "MDF Boards", text: "Wardrobes • TV Units • Wall Panels • Bedroom Furniture" },
  { title: "Particle Boards", text: "Office Furniture • Storage • Study Tables • Bookshelves" },
  { title: "HMR Boards", text: "Modular Kitchens • Utility Areas • Moisture-Prone Applications" },
  { title: "HDHMR Boards", text: "100% wood-based core material range" },
];

const GrowingWithTN = () => {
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 xl:gap-20 items-center">
          {/* Left */}
          <div>
            <h2
              data-reveal
              className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-[#222222]"
            >
              Our Board Solutions.
              <span className="block text-[#F68B1F]">Endless Possibilities.</span>
            </h2>

            {/* <div data-reveal style={{ "--d": "80ms" }} className="mt-6 space-y-5">
              <p className="max-w-[560px] text-sm sm:text-base font-normal leading-relaxed text-[#00000099]">
                We are not standing still. Our product roadmap reflects where the
                interior industry is heading — more material diversity, higher
                performance standards, and greater environmental responsibility.
              </p>
              <p className="max-w-[560px] text-sm sm:text-base font-normal leading-relaxed text-[#00000099]">
                Upcoming additions include MDF Boards, Waterproof Grade, Fireproof
                Grade, and a Glossy Finish Collection — each designed to serve the
                evolving needs of Tamil Nadu&apos;s residential and commercial
                projects.
              </p>
            </div> */}

            <div data-reveal style={{ "--d": "160ms" }} className="mt-8">
              <Link
                href="/products"
                className="inline-block bg-[#F68B1F]/90 hover:bg-[#F68B1F] text-white text-sm font-medium tracking-wide px-7 py-3.5 rounded-lg transition-colors duration-200 whitespace-nowrap"
              >
                See Our Product Roadmap →
              </Link>
            </div>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 min-[480px]:grid-cols-2 gap-4">
            {upcoming.map((u, i) => (
              <div key={u.title} data-reveal style={{ "--d": `${i * 80}ms` }}>
                <div className="relative h-full rounded-2xl border border-[#E9E4DF] bg-[#F8F6F2] p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  {/* <span className="absolute right-4 top-4 rounded-full border border-[#F68B1F]/40 bg-[#FEF0DC] px-2.5 py-0.5 text-[10px] font-semibold text-[#F68B1F]">
                    {u.year}
                  </span> */}
                  {/* <p className="text-[10px] font-semibold uppercase tracking-widest text-[#00000066]">
                    Coming Soon
                  </p> */}
                  <p className="mt-3 pr-10 text-lg font-normal leading-snug text-[#222222]">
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
      </div>
    </section>
  );
};

export default GrowingWithTN;