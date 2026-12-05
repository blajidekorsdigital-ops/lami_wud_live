"use client";
import React, { useEffect, useRef } from "react";

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

const audience = [
  "Homeowners",
  "Interior Designers",
  "Architects",
  "Office Projects",
  "Furniture Manufacturers",
  "Commercial Projects",
];

const cities = [
  "Chennai",
  "Coimbatore",
  "Madurai",
  "Trichy",
  "Salem",
  "Vellore",
  "Tirunelveli",
  "Erode",
];

const ServingTamilNadu = () => {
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
              Serving Tamil Nadu
              <span className="block">
                from <span className="text-[#F68B1F]">Chennai</span>
              </span>
            </h2>

            <div
              data-reveal
              style={{ "--d": "80ms" }}
              className="mt-6 space-y-5"
            >
              <p className="max-w-[560px] text-sm sm:text-base font-normal leading-relaxed text-[#00000099]">
                LAMIWUD supplies 100% Woodbase Prelam Boards for furniture and
                interior projects across Tamil Nadu.
              </p>
              <p className="max-w-[560px] text-sm sm:text-base font-normal leading-relaxed text-[#00000099]">
                From homeowners and interior designers to furniture
                manufacturers, architects, and project teams, we provide
                reliable board solutions for projects of every scale.
              </p>
            </div>

            <ul
              data-reveal
              style={{ "--d": "160ms" }}
              className="mt-8 grid grid-cols-1 min-[400px]:grid-cols-2 gap-x-8 gap-y-4 max-w-[560px]"
            >
              {audience.map((a) => (
                <li
                  key={a}
                  className="flex items-center gap-3 text-[13px] text-[#444444]"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F68B1F]" />
                  {a}
                </li>
              ))}
            </ul>
          </div>

          {/* Right card */}
          <div
            data-reveal
            style={{ "--d": "120ms" }}
            className="rounded-3xl border border-[#E9E4DF] bg-[#F7F5F1] px-5 py-10 sm:px-10 sm:py-12 text-center"
          >
            <div className="mx-auto flex h-32 w-32 sm:h-36 sm:w-36 flex-col items-center justify-center rounded-full border-2 border-[#F68B1F] bg-white">
              <p className="text-lg sm:text-xl font-normal text-[#F68B1F]">
                Chennai
              </p>
              <p className="mt-1 text-[10px] sm:text-[11px] text-[#00000080]">
                LAMIWUD Base
              </p>
            </div>

            <p className="mt-8 text-xl sm:text-2xl font-normal text-[#222222]">
              Built in Chennai | Designed for Every Space.
            </p>
            <p className="mx-auto mt-3 max-w-[450px] text-sm leading-relaxed text-[#00000080]">
              Premium 100% Woodbase Prelam Boards for modern furniture and
              interiors, with a range of MDF, Particle Board, and HMR solutions.
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {cities.map((c) => (
                <span
                  key={c}
                  className="rounded-full border border-[#E9E4DF] bg-white px-3.5 py-1.5 text-[11px] font-medium text-[#5A302F] transition-colors duration-200 hover:border-[#F68B1F] hover:text-[#F68B1F]"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServingTamilNadu;
