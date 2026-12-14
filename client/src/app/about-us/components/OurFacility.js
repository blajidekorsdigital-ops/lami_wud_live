"use client";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { cloudinary } from "@/assets/Cloudinary";
const FacilityImg = cloudinary.about.capacity;

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

const points = [
  {
    title: "Quality-Focused Manufacturing",
    text: "Controlled processes help maintain consistency across the board range.",
  },
  {
    title: "Consistent Surface Finish",
    text: "Premium decorative surfaces designed to deliver a uniform appearance.",
  },
  {
    title: "Quality Inspection",
    text: "Boards are checked to maintain consistent quality before they reach customers.",
  },
];

const OurFacility = () => {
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
    <section ref={ref} className="bg-[#3A2624] py-16 lg:py-24 w-full">
      <div className={wrapper}>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_0.9fr] gap-10 lg:gap-12 xl:gap-20 items-center">
          {/* Text */}
          <div className="order-2 lg:order-1">
            <div data-reveal className="flex items-center gap-3 mb-4">
              <span className="h-px w-7 bg-[#F68B1F]" />
              <span className="text-xs font-semibold uppercase tracking-widest text-[#F68B1F]">
                OUR CAPABILITY
              </span>
            </div>

            <h2
              data-reveal
              style={{ "--d": "80ms" }}
              className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-white"
            >
              Precision in
              <span className="block text-[#F68B1F]">Every Board</span>
              {/* <span className="block">in Chennai</span> */}
            </h2>

            <p
              data-reveal
              style={{ "--d": "160ms" }}
              className="mt-6 max-w-[560px] text-sm sm:text-base font-normal leading-relaxed text-white/70"
            >
              A great-looking piece of furniture begins with a board that
              delivers consistency. Our manufacturing approach focuses on
              quality, dimensional accuracy, surface finish, and reliable
              performance so that every board is ready for its intended
              application.
            </p>

            <div className="mt-8 space-y-3 max-w-[560px]">
              {points.map((p, i) => (
                <div
                  key={p.title}
                  data-reveal
                  style={{ "--d": `${240 + i * 80}ms` }}
                  className="rounded-xl border border-white/10 bg-white/5 px-5 py-4 transition-colors duration-300 hover:bg-white/10"
                >
                  <p className="text-sm font-semibold text-white">{p.title}</p>
                  <p className="mt-1 text-[13px] text-white/60">{p.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div
            data-reveal
            style={{ "--d": "120ms" }}
            className="order-1 lg:order-2"
          >
            <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/5] w-full overflow-hidden rounded-2xl">
              <Image
                src={FacilityImg}
                alt="Lamiwud manufacturing facility in Chennai"
                fill
                sizes="(min-width:1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurFacility;
