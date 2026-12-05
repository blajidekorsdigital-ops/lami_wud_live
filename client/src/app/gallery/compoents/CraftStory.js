"use client";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { cloudinary } from "@/assets/Cloudinary";

// TODO: map to your actual Cloudinary key
const CraftImg = cloudinary.galleryPage.story;

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

const tags = [
  "Residential Projects",
  "Commercial Projects",
  "Product Collections",
  "Manufacturing",
  "Design Variations",
  "Interior Inspiration",
];

const CraftStory = () => {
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
          <div className="order-2 lg:order-1">
            <h2
              data-reveal
              className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-[#222222]"
            >
              Every Image Tells
              <span className="block text-[#F68B1F]">a Story of Craft</span>
            </h2>

            <p
              data-reveal
              style={{ "--d": "80ms" }}
              className="mt-6 max-w-[560px] text-sm sm:text-base font-normal leading-relaxed text-[#00000099]"
            >
              Every project reflects the possibilities of the right board—from
              the first design idea to the finished interior. Explore LAMIWUD
              through real applications, premium finishes, product collections,
              manufacturing, and design inspiration.
            </p>

            <div
              data-reveal
              style={{ "--d": "160ms" }}
              className="mt-8 grid grid-cols-1 min-[480px]:grid-cols-2 gap-3 max-w-[560px]"
            >
              {tags.map((t) => (
                <div
                  key={t}
                  className="flex items-center gap-3 rounded-xl border border-[#E9E4DF] bg-[#F7F5F1] px-4 py-3.5 transition-colors duration-300 hover:border-[#F68B1F]/40"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F68B1F]" />
                  <span className="text-[13px] text-[#222222]">{t}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right */}
          <div
            data-reveal
            style={{ "--d": "120ms" }}
            className="relative order-1 lg:order-2"
          >
            <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3.4] w-full overflow-hidden rounded-2xl">
              <Image
                src={CraftImg}
                alt="Lamiwud modular kitchen"
                fill
                sizes="(min-width:1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>

            <div className="absolute bottom-3 left-3 right-3 sm:bottom-5 sm:left-5 sm:right-5 flex items-center justify-between gap-4 rounded-xl bg-white/95 px-4 py-4 sm:px-5 shadow-lg backdrop-blur-sm">
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-[#F68B1F]">
                  Gallery Collection
                </p>
                <p className="mt-1.5 text-sm sm:text-base font-normal text-[#222222]">
                  100+ Premium Designs
                </p>
              </div>
              <p className="text-2xl sm:text-3xl font-normal text-[#F68B1F] leading-none">
                18+
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CraftStory;
