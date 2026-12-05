"use client";
import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Check } from "lucide-react";
import { cloudinary } from "@/assets/Cloudinary";
const KitchenImg = cloudinary.applications.homeOne;
const WardrobeImg = cloudinary.applications.homeTwo;
const LivingImg = cloudinary.applications.homeThree;
// const BedroomImg = cloudinary.applications.homeFour;

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

const spaces = [
  {
    title: "Modular Kitchens",
    text: "Boards for kitchen cabinets, carcasses and storage solutions.",
    features: ["Kitchen Cabinets", "Carcasses", "Storage Units"],
    thickness: ["12mm", "18mm"],
    href: "/products",
    image: KitchenImg,
  },
  {
    title: "Wardrobes & Storage",
    text: "Create wardrobes that combine practical storage with premium finishes.",
    features: ["Wardrobes", "Storage Units", "Shoe Racks"],
    thickness: ["9mm", "12mm", "18mm"],
    href: "/products",
    image: WardrobeImg,
  },
  {
    title: "Living Spaces",
    text: "Bring a consistent wood-based finish across your living spaces.",
    features: ["TV Units", "Wall Panels", "Cots"],
    thickness: ["9mm", "12mm"],
    href: "/products",
    image: LivingImg,
  },
];

const ModernHome = () => {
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
        <div className="mx-auto max-w-[620px] text-center">
          <h2
            data-reveal
            className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-[#222222]"
          >
            For the Modern <span className="text-[#F68B1F]">Home</span>
          </h2>
          <p
            data-reveal
            style={{ "--d": "80ms" }}
            className="mt-5 text-sm sm:text-base font-normal leading-relaxed text-[#00000080]"
          >
            Beautiful Furniture Starts with the Right Board - Create functional,
            stylish interiors with LAMIWUD boards designed for everyday
            furniture applications.
          </p>
        </div>

        <div className="mt-12 md:mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {spaces.map((s, i) => (
            <div
              key={s.title}
              data-reveal
              style={{ "--d": `${(i % 2) * 100}ms` }}
              className={
                spaces.length % 2 !== 0 && i === spaces.length - 1
                  ? "md:col-span-2 md:mx-auto md:w-full md:max-w-[calc(50%-12px)]"
                  : ""
              }
            >
              <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E9E4DF] bg-white transition-shadow duration-300 hover:shadow-xl">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={s.image}
                    alt={s.title}
                    fill
                    sizes="(min-width:768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-8">
                  <p className="text-xl sm:text-2xl font-normal text-[#222222]">
                    {s.title}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#00000099]">
                    {s.text}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {s.features.map((f) => (
                      <span
                        key={f}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#E9E4DF] bg-[#F7F5F1] px-3 py-1 text-[11px] font-medium text-[#5A302F]"
                      >
                        <Check
                          className="h-3 w-3 text-[#F68B1F]"
                          strokeWidth={2.5}
                        />
                        {f}
                      </span>
                    ))}
                  </div>

                  {/* <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className="mr-1 text-[11px] font-semibold text-[#444444]">
                      Recommended:
                    </span>
                    {s.thickness.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-[#FEF0DC] px-3 py-1 text-[11px] font-semibold text-[#F68B1F]"
                      >
                        {t}
                      </span>
                    ))}
                  </div> */}

                  <div className="mt-auto pt-6">
                    <Link
                      href={s.href}
                      className="inline-block rounded-md border border-[#F68B1F] px-5 py-2.5 text-xs font-medium tracking-wide text-[#F68B1F] transition-colors duration-200 hover:bg-[#F68B1F] hover:text-white"
                    >
                      View Suitable Products →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ModernHome;
