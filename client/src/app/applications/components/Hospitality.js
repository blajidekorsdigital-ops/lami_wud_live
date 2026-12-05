"use client";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { cloudinary } from "@/assets/Cloudinary";
const HotelImg = cloudinary.applications.hotels;
const RestaurantImg = cloudinary.applications.restaurants;
const CafeImg = cloudinary.applications.cafes;

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

const venues = [
  { label: "Hotels", image: HotelImg },
  { label: "Restaurants", image: RestaurantImg },
  { label: "Cafes & Bars", image: CafeImg },
];

const Hospitality = () => {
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
            Where Atmosphere <span className="text-[#F68B1F]">Is Everything</span>
          </h2>
          <p
            data-reveal
            style={{ "--d": "80ms" }}
            className="mx-auto mt-5 max-w-[520px] text-sm sm:text-base font-normal leading-relaxed text-[#00000080]"
          >
            Hotels, restaurants, and cafes depend on surfaces that look exceptional on
            arrival and maintain that quality for years of intensive use.
          </p>
        </div>

        <div className="mt-12 md:mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {venues.map((v, i) => (
            <div
              key={v.label}
              data-reveal
              style={{ "--d": `${i * 100}ms` }}
              className={i === 2 ? "sm:col-span-2 lg:col-span-1" : ""}
            >
              <div className="group relative aspect-[4/3] sm:aspect-[4/5] overflow-hidden rounded-2xl">
                <Image
                  src={v.image}
                  alt={v.label}
                  fill
                  sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <p className="absolute bottom-4 left-5 right-5 text-xl md:text-2xl font-normal text-white">
                  {v.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hospitality;