"use client";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { cloudinary } from "@/assets/Cloudinary";
const OfficeImg = cloudinary.applications.builtOne;
const ShowroomImg = cloudinary.applications.builtTwo;
const WorkspaceImg = cloudinary.applications.builtThree;

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

const recommended = [
  "Commercial Plywood",
  "Marine / WR Grade",
  "18mm – 25mm Thickness",
  "Matte or Satin Finish",
];

const spaces = [
  {
    title: "Corporate Offices",
    text: "Workstations, storage and meeting spaces designed for everyday use.",
    tags: ["Workstations", "Storage Units", "Filing Cabinets"],
    image: OfficeImg,
  },
  {
    title: "Conference & Meeting Spaces",
    text: "Create professional spaces with coordinated furniture finishes.",
    tags: ["Conference Tables", "Wall Panels"],
    image: ShowroomImg,
  },
  {
    title: "Office Storage",
    text: "Practical furniture solutions for organised workspaces.",
    tags: ["Storage Units", "Filing Cabinets"],
    image: WorkspaceImg,
  },
];

const BuiltForBusiness = () => {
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
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.75fr_1.5fr] lg:gap-8 xl:gap-12 items-start">
          {/* Left (sticky on desktop) */}
          <div className="lg:sticky lg:top-28">
            <h2
              data-reveal
              className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-[#222222]"
            >
              Built for
              <span className="block text-[#F68B1F]">Business</span>
            </h2>

            <p
              data-reveal
              style={{ "--d": "80ms" }}
              className="mt-6 max-w-[460px] text-sm sm:text-base font-normal leading-relaxed text-[#00000099]"
            >
              Furniture That Works as Hard as Your Space - From everyday
              workstations to organised storage, LAMIWUD helps create functional
              office environments with consistent finishes.
            </p>

            <div
              data-reveal
              style={{ "--d": "160ms" }}
              className="mt-8 max-w-[460px] rounded-xl border border-[#E9E4DF] bg-[#F7F5F1] p-5"
            >
              <p className="text-[10px] font-semibold uppercase tracking-widest text-[#F68B1F]">
                Recommended for Commercial
              </p>
              <ul className="mt-3 space-y-2">
                {recommended.map((r) => (
                  <li
                    key={r}
                    className="flex items-center gap-2.5 text-[13px] text-[#444444]"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F68B1F]" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Cards */}
          <div className="space-y-4">
            {spaces.map((s, i) => (
              <div key={s.title} data-reveal style={{ "--d": `${i * 100}ms` }}>
                <div className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-[#E9E4DF] bg-white transition-shadow duration-300 hover:shadow-xl sm:grid-cols-2">
                  <div className="order-2 sm:order-1 flex flex-col justify-center p-5 sm:p-6 xl:p-8">
                    <p className="text-xl font-normal text-[#222222]">
                      {s.title}
                    </p>
                    <p className="mt-3 text-[13px] leading-relaxed text-[#00000099]">
                      {s.text}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {s.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-[#E9E4DF] bg-[#F7F5F1] px-3 py-1 text-[11px] font-medium text-[#5A302F]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="order-1 sm:order-2 relative aspect-[16/10] sm:aspect-auto sm:min-h-[240px] overflow-hidden">
                    <Image
                      src={s.image}
                      alt={s.title}
                      fill
                      sizes="(min-width:1024px) 30vw, (min-width:640px) 40vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BuiltForBusiness;
