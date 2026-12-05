"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import EnquiryModal from "@/components/EnquiryModal";


const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

const h2Cls =
  "text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-[#222222]";

const pCls =
  "text-sm sm:text-base font-normal leading-relaxed text-[#00000099]";

const Eyebrow = ({ children, center = false, delay }) => (
  <div
    data-reveal
    style={delay ? { "--d": delay } : undefined}
    className={`flex items-center gap-3 mb-4 ${center ? "justify-center" : ""}`}
  >
    <span className="h-px w-7 bg-[#F68B1F]" />
    <span className="text-xs font-semibold uppercase tracking-widest text-[#F68B1F]">
      {children}
    </span>
    {center && <span className="h-px w-7 bg-[#F68B1F]" />}
  </div>
);

export default function BoardDetailView({ board }) {
  const ref = useRef(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedThickness, setSelectedThickness] = useState(
    board.defaultThickness || board.thicknesses[0],
  );
  const [selectedSize, setSelectedSize] = useState(
    board.defaultSize || board.sizes[0],
  );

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
    <>
      <div ref={ref} className="w-full bg-white">
        {/* 1. HERO OVERVIEW */}
        <section className="bg-white py-16 w-full">
          <div className={wrapper}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 xl:gap-20 items-center">
              {/* Content */}
              <div className="order-2 lg:order-1">
                <Eyebrow>{board.tag}</Eyebrow>

                <h1 data-reveal style={{ "--d": "80ms" }} className={h2Cls}>
                  {board.title}
                </h1>

                <p
                  data-reveal
                  style={{ "--d": "160ms" }}
                  className={`mt-6 max-w-[560px] ${pCls}`}
                >
                  {board.heroDesc}
                </p>

                <div
                  data-reveal
                  style={{ "--d": "200ms" }}
                  className="mt-8 flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4"
                >
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F68B1F]/90 px-7 py-3.5 text-sm font-medium tracking-wide text-white whitespace-nowrap transition-colors duration-200 hover:bg-[#F68B1F] cursor-pointer"
                  >
                    Download Brochure
                  </button>
                  <Link
                    href="#decor-surfaces"
                    className="inline-flex items-center justify-center rounded-lg border border-[#E9E4DF] bg-white px-7 py-3.5 text-sm font-medium tracking-wide text-[#5A302F] whitespace-nowrap transition-colors duration-200 hover:border-[#F68B1F] hover:text-[#F68B1F]"
                  >
                    Explore Decor Designs
                  </Link>
                </div>

                <div
                  data-reveal
                  style={{ "--d": "260ms" }}
                  className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-[#E9E4DF] pt-6 sm:grid-cols-4"
                >
                  {board.heroPills.map((pill, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FEF0DC]">
                        <Check
                          className="h-3.5 w-3.5 text-[#F68B1F]"
                          strokeWidth={3}
                        />
                      </span>
                      <span className="text-[13px] font-medium text-[#222222]">
                        {pill}
                      </span>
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
                <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden rounded-2xl">
                  <Image
                    src={board.heroImage}
                    alt={board.title}
                    fill
                    sizes="(min-width:1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. WHAT IS */}
        <section className="bg-[#F8F6F2] py-16 w-full">
          <div className={wrapper}>
            <div className="mx-auto max-w-[760px] text-center">
              <Eyebrow center>
                WHAT IS {board.title.replace(" Boards", "").toUpperCase()}?
              </Eyebrow>

              <h2
                data-reveal
                style={{ "--d": "80ms" }}
                className={`${h2Cls} whitespace-pre-line`}
              >
                {board.whatIsTitle}
              </h2>

              <div
                data-reveal
                style={{ "--d": "160ms" }}
                className="mx-auto mt-6 max-w-6xl space-y-4"
              >
                {board.whatIsParagraphs.map((para, i) => (
                  <p key={i} className={pCls}>
                    {para}
                  </p>
                ))}
              </div>
            </div>

            <div className="mt-12 md:mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {board.whatIsCards.map((card, i) => (
                <div key={i} data-reveal style={{ "--d": `${i * 80}ms` }}>
                  <div className="h-full rounded-2xl border border-[#E9E4DF] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#F68B1F]/40 hover:shadow-lg">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FEF0DC] text-sm font-medium text-[#F68B1F]">
                      0{i + 1}
                    </span>
                    <p className="mt-5 text-base font-semibold text-[#222222]">
                      {card.title}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#00000080]">
                      {card.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. WHERE IS IT USED */}
        <section className="bg-white py-16 w-full">
          <div className={wrapper}>
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-10 lg:gap-12 xl:gap-16 items-center">
              {/* Left */}
              <div>
                <Eyebrow>{board.whereUsedTag}</Eyebrow>

                <h2 data-reveal style={{ "--d": "80ms" }} className={h2Cls}>
                  {board.whereUsedTitle}
                </h2>

                <p
                  data-reveal
                  style={{ "--d": "160ms" }}
                  className={`mt-6 max-w-[520px] ${pCls}`}
                >
                  {board.whereUsedDesc}
                </p>

                <ul className="mt-8 space-y-3">
                  {board.applicationsList.map((item, idx) => (
                    <li
                      key={idx}
                      data-reveal
                      style={{ "--d": `${200 + idx * 60}ms` }}
                      className="flex items-center gap-3 text-[13px] text-[#444444]"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FEF0DC]">
                        <Check
                          className="h-3 w-3 text-[#F68B1F]"
                          strokeWidth={3}
                        />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right grid */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {board.applicationImages.map((app, idx) => (
                  <div
                    key={idx}
                    data-reveal
                    style={{
                      "--d": `${(idx % 4) * 70 + Math.floor(idx / 4) * 60}ms`,
                    }}
                  >
                    <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl">
                      <Image
                        src={app.img}
                        alt={app.label}
                        fill
                        sizes="(min-width:1024px) 20vw, (min-width:640px) 25vw, 50vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                      <p className="absolute bottom-3 left-3 right-3 text-sm font-normal text-white">
                        {app.label}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. THICKNESSES & SIZES */}
        <section className="bg-[#F8F6F2] py-16 w-full">
          <div className={wrapper}>
            <div className="mx-auto max-w-[760px] text-center">
              <Eyebrow center>AVAILABLE THICKNESSES &amp; SIZES</Eyebrow>
              <h2 data-reveal style={{ "--d": "80ms" }} className={h2Cls}>
                Multiple Options to
                <span className="block text-[#F68B1F]">Match Your Needs</span>
              </h2>
            </div>

            <div className="mt-12 md:mt-14 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-20 items-center">
              {/* Options */}
              <div className="space-y-8">
                <div data-reveal>
                  <p className="text-base font-semibold text-[#222222]">
                    Thickness Options
                  </p>
                  <p className="mt-1 mb-4 text-[13px] text-[#00000080]">
                    Choose the right thickness for your application.
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {board.thicknesses.map((thick) => {
                      const isActive = selectedThickness === thick;
                      return (
                        <button
                          key={thick}
                          type="button"
                          onClick={() => setSelectedThickness(thick)}
                          className={`rounded-lg border px-5 py-2.5 text-sm font-medium transition-colors duration-200 ${
                            isActive
                              ? "border-[#F68B1F] bg-[#FEF0DC] text-[#F68B1F]"
                              : "border-[#E9E4DF] bg-white text-[#5A302F] hover:border-[#F68B1F] hover:text-[#F68B1F]"
                          }`}
                        >
                          {thick}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div data-reveal style={{ "--d": "80ms" }}>
                  <p className="text-base font-semibold text-[#222222]">
                    Available Sizes
                  </p>
                  <p className="mt-1 mb-4 text-[13px] text-[#00000080]">
                    Standard sheet sizes for easy planning and application.
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {board.sizes.map((size) => {
                      const isActive = selectedSize === size;
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setSelectedSize(size)}
                          className={`rounded-lg border px-5 py-2.5 text-sm font-medium transition-colors duration-200 ${
                            isActive
                              ? "border-[#F68B1F] bg-[#FEF0DC] text-[#F68B1F]"
                              : "border-[#E9E4DF] bg-white text-[#5A302F] hover:border-[#F68B1F] hover:text-[#F68B1F]"
                          }`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Image */}
              <div data-reveal style={{ "--d": "120ms" }}>
                <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden rounded-2xl">
                  <Image
                    src={board.thicknessImage}
                    alt={`${board.title} thicknesses`}
                    fill
                    sizes="(min-width:1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. DECOR SURFACES */}
        <section id="decor-surfaces" className="bg-white py-16 w-full">
          <div className={wrapper}>
            <div className="mx-auto max-w-[680px] text-center">
              <Eyebrow center>{board.decorTag}</Eyebrow>
              <h2 data-reveal style={{ "--d": "80ms" }} className={h2Cls}>
                {board.decorTitle}
              </h2>
              <p
                data-reveal
                style={{ "--d": "160ms" }}
                className="mx-auto mt-5 max-w-[520px] text-sm sm:text-base font-normal leading-relaxed text-[#00000080]"
              >
                {board.decorDesc}
              </p>
            </div>

            <div className="mt-12 md:mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {board.decorItems.map((decor, idx) => (
                <div
                  key={idx}
                  data-reveal
                  style={{
                    "--d": `${(idx % 4) * 80 + Math.floor(idx / 4) * 60}ms`,
                  }}
                >
                  <div className="group h-full overflow-hidden rounded-2xl border border-[#E9E4DF] bg-[#F7F5F1] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      <Image
                        src={decor.img}
                        alt={decor.title}
                        fill
                        sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4 sm:p-5">
                      <p className="text-base font-semibold text-[#222222]">
                        {decor.title}
                      </p>
                      <p className="mt-1.5 text-[13px] text-[#00000080]">
                        {decor.subtitle}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
      {/* Catalogue Enquiry Modal */}
      <EnquiryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
