"use client";
import React, { useEffect, useRef } from "react";
// import Link from "next/link";
import Image from "next/image";
import ResidentialImg from "@/assets/HomeImages/Trans1.webp"
import KitchenImg from "@/assets/HomeImages/Trans2.webp"
import WardrobeImg from "@/assets/HomeImages/Trans3.webp"
import OfficeImg from "@/assets/HomeImages/Trans4.webp"
import CommercialImg from "@/assets/HomeImages/Trans5.webp"
import HotelImg from "@/assets/HomeImages/Trans6.webp"
import EducationImg from "@/assets/HomeImages/Trans7.webp"
import ArchitecturalImg from "@/assets/HomeImages/Trans8.webp"

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

const applications = [
  { label: "Residential Interiors", image: ResidentialImg },
  { label: "Luxury Kitchens", image: KitchenImg },
  { label: "Wardrobes", image: WardrobeImg },
  { label: "Office Furniture", image: OfficeImg },
  { label: "Commercial Spaces", image: CommercialImg },
  { label: "Hotels & Hospitality", image: HotelImg },
  { label: "Educational Institutions", image: EducationImg },
  { label: "Retail & Display Furniture", image: ArchitecturalImg },
];

const ApplicationsGrid = () => {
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
      { threshold: 0.15 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className="bg-white py-16 w-full">
      <div className={wrapper}>
        <h2
          data-reveal
          className="text-center text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-[#222222]"
        >
          Where Lamiwud <span className="text-[#F68B1F]">Transforms Spaces</span>
        </h2>

        <div className="mt-12 md:mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
          {applications.map((a, i) => (
            <div key={a.label} data-reveal style={{ "--d": `${(i % 4) * 80}ms` }}>
              <div
                // href={a.href}
                className="group relative block aspect-[3/4] overflow-hidden rounded-xl"
              >
                <Image
                  src={a.image}
                  alt={a.label}
                  fill
                  sizes="(min-width:768px) 25vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <h3 className="absolute bottom-3 left-3 right-3 text-sm md:text-base font-semibold leading-tight text-white">
                  {a.label}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ApplicationsGrid;