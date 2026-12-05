"use client";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { cloudinary } from "@/assets/Cloudinary";

// TODO: map these to your actual Cloudinary keys
const finishes = [
  {
    label: "Woodgrain",
    dot: "bg-[#D2B48C]",
    image: cloudinary.galleryPage.woodOne,
  },
  {
    label: "Teak",
    dot: "bg-[#C0622F]",
    image: cloudinary.galleryPage.woodTwo,
  },
  {
    label: "Walnut",
    dot: "bg-[#E8C9B0]",
    image: cloudinary.galleryPage.woodThree,
  },
  {
    label: "Oak",
    dot: "bg-[#6B4A3A]",
    image: cloudinary.galleryPage.woodFour,
  },
  {
    label: "Maple",
    dot: "bg-[#3A2624]",
    image: cloudinary.galleryPage.woodFive,
  },
  {
    label: "Mahogany",
    dot: "bg-[#2B1D18]",
    image: cloudinary.galleryPage.woodSix,
  },
  {
    label: "Light Birch",
    dot: "bg-[#E9D8BF]",
    image: cloudinary.galleryPage.woodSeven,
  },
  {
    label: "Wenge",
    dot: "bg-[#D4A017]",
    image: cloudinary.galleryPage.woodEight,
  },
  {
    label: "Cherry",
    dot: "bg-[#8A4B3C]",
    image: cloudinary.galleryPage.woodNine,
  },
  {
    label: "Marble",
    dot: "bg-[#8A3A44]",
    image: cloudinary.galleryPage.woodTen,
  },
  {
    label: "Fabric",
    dot: "bg-[#B78B76]",
    image: cloudinary.galleryPage.woodEleven,
  },
  {
    label: "Louver",
    dot: "bg-[#8B6F52]",
    image: cloudinary.galleryPage.woodTwelve,
  },
  {
    label: "Chevron",
    dot: "bg-[#A87950]",
    image: cloudinary.galleryPage.woodThirteen,
  },
  {
    label: "Grill",
    dot: "bg-[#5C5148]",
    image: cloudinary.galleryPage.woodFourteen,
  },
  {
    label: "Plain Colours",
    dot: "bg-[#D8D0C5]",
    image: cloudinary.galleryPage.woodFifteen,
  },
];

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

const WoodFinishes = () => {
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
        <div className="mx-auto max-w-[680px] text-center">
          <h2
            data-reveal
            className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-[#222222]"
          >
            100+ Premium <span className="text-[#F68B1F]">Wood Finishes</span>
          </h2>
          <p
            data-reveal
            style={{ "--d": "80ms" }}
            className="mx-auto mt-5 max-w-[520px] text-sm sm:text-base font-normal leading-relaxed text-[#00000080]"
          >
            Every surface has its own character. Explore LAMIWUD&apos;s range of
            wood-inspired grains, textures, and finishes designed to complement
            different interior styles.
          </p>
        </div>

        <div className="mt-12 md:mt-14 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
          {finishes.map((f, i) => (
            <div
              key={f.label}
              data-reveal
              style={{ "--d": `${(i % 5) * 70 + Math.floor(i / 5) * 60}ms` }}
            >
              <div className="group relative aspect-[4/5] sm:aspect-square overflow-hidden rounded-2xl">
                <Image
                  src={f.image}
                  alt={f.label}
                  fill
                  sizes="(min-width:1024px) 20vw, (min-width:768px) 33vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2.5">
                  <span
                    className={`h-2.5 w-2.5 shrink-0 rounded-full border border-white/50 ${f.dot}`}
                  />
                  <p className="text-sm sm:text-base font-medium text-white">
                    {f.label}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WoodFinishes;
