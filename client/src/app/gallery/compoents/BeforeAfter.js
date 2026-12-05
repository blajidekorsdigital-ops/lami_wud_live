"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { cloudinary } from "@/assets/Cloudinary";

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

// TODO: map to your actual Cloudinary keys
const projects = [
  {
    key: "kitchen",
    label: "Modular Kitchen",
    before: cloudinary.galleryPage.before,
    after: cloudinary.galleryPage.after,
  },
  {
    key: "office",
    label: "Office Interior",
    before: cloudinary.galleryPage.before,
    after: cloudinary.galleryPage.after,
  },
  {
    key: "hotel",
    label: "Hotel Reception",
    before: cloudinary.galleryPage.before,
    after: cloudinary.galleryPage.after,
  },
];

const BeforeAfter = () => {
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

  const current = projects[active];

  return (
    <section ref={ref} className="bg-white py-16 w-full">
      <div className={wrapper}>
        <div className="mx-auto max-w-[680px] text-center">
          <h2
            data-reveal
            className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-[#222222]"
          >
            Before &amp;{" "}
            <span className="text-[#F68B1F]">After Transformation</span>
          </h2>
          <p
            data-reveal
            style={{ "--d": "80ms" }}
            className="mx-auto mt-5 max-w-[440px] text-sm sm:text-base font-normal leading-relaxed text-[#00000080]"
          >
            See the difference Lamiwud plywood makes in real interior
            transformation projects.
          </p>

          {/* Tabs */}
          <div
            data-reveal
            style={{ "--d": "140ms" }}
            className="mt-8 flex flex-wrap items-center justify-center gap-2.5"
          >
            {projects.map((p, i) => (
              <button
                key={p.key}
                type="button"
                onClick={() => setActive(i)}
                className={`rounded-full border px-5 py-2 text-xs font-medium tracking-wide transition-colors duration-200 ${
                  active === i
                    ? "border-[#F68B1F] bg-[#F68B1F] text-white"
                    : "border-[#E9E4DF] bg-white text-[#222222] hover:border-[#F68B1F] hover:text-[#F68B1F]"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Before / After */}
        <div
          data-reveal
          style={{ "--d": "200ms" }}
          className="mt-10 md:mt-12 grid grid-cols-1 items-center gap-4 md:grid-cols-[1fr_auto_1fr] md:gap-5"
        >
          <div
            key={`b-${current.key}`}
            className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl animate-[contentFade_0.5s_ease-out]"
          >
            <Image
              src={current.before}
              alt={`${current.label} before`}
              fill
              sizes="(min-width:768px) 45vw, 100vw"
              className="object-cover"
            />
            <span className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-white backdrop-blur-sm">
              Before
            </span>
          </div>

          <div className="flex flex-row items-center justify-center gap-3 md:flex-col md:gap-2">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F68B1F] text-white shadow-md">
              <ArrowRight className="h-5 w-5 rotate-90 md:rotate-0" />
            </span>
            <span className="text-center text-[9px] font-semibold uppercase leading-tight tracking-widest text-[#F68B1F]">
              Lami
              <br className="hidden md:block" /> Wud
            </span>
          </div>

          <div
            key={`a-${current.key}`}
            className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl animate-[contentFade_0.5s_ease-out]"
          >
            <Image
              src={current.after}
              alt={`${current.label} after`}
              fill
              sizes="(min-width:768px) 45vw, 100vw"
              className="object-cover"
            />
            <span className="absolute left-4 top-4 rounded-full bg-[#F68B1F] px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-white">
              After
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfter;