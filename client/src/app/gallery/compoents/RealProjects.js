"use client";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { cloudinary } from "@/assets/Cloudinary";

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

// TODO: map these to your actual Cloudinary keys
const top = [
  {
    tag: "Residential",
    location: "Chennai",
    title: "Luxury Residence",
    text: "Complete home interiors using moisture-resistant boards for kitchen cabinets and decorative boards for wardrobes and living-room furniture.",
    products: "WR Grade · Premium Decorative",
    image: cloudinary.galleryPage.projectOne,
  },
  {
    tag: "Commercial",
    location: "Chennai",
    title: "Corporate Office",
    text: "Open-plan office fit-outs featuring workstations, storage units, and conference furniture using commercial-grade boards.",
    products: "Commercial · 18mm",
    image: cloudinary.galleryPage.projectTwo,
  },
  {
    tag: "Hospitality",
    location: "Tamil Nadu",
    title: "Hotel Interior",
    text: "Boutique hospitality interiors featuring guest-room furniture, lobby reception counters, and wall-panel applications.",
    products: "Premium · 18mm & 25mm",
    image: cloudinary.galleryPage.projectThree,
  },
];

const bottom = [
  {
    tag: "Commercial",
    // location: "gfhgf",
    title: "Retail Showroom",
    text: "Retail fit-outs featuring display shelves, feature panels, and reception counters designed for a refined customer experience.",
    products: "Decorative · 12mm",
    image: cloudinary.galleryPage.projectFour,
  },
  {
    tag: "Institutional",
    // location: "",
    title: "Educational Institution",
    text: "Furniture and storage solutions designed for educational environments, combining durability with practical functionality.",
    products: "Commercial · 18mm",
    image: cloudinary.galleryPage.projectFive,
  },
];

const RealProjects = () => {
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
        <div className="mx-auto max-w-[760px] text-center">
          <h2
            data-reveal
            className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-[#222222]"
          >
            Real Projects,{" "}
            <span className="text-[#F68B1F]">Real Craftsmanship</span>
          </h2>
        </div>

        {/* Top row — 3 vertical cards */}
        <div className="mt-12 md:mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {top.map((p, i) => (
            <div
              key={p.title}
              data-reveal
              style={{ "--d": `${i * 100}ms` }}
              className={i === 2 ? "md:col-span-2 lg:col-span-1" : ""}
            >
              <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E9E4DF] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#FEF0DC] px-3 py-1 text-[11px] font-semibold text-[#F68B1F]">
                      {p.tag}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#E9E4DF] bg-[#F7F5F1] px-3 py-1 text-[11px] text-[#444444]">
                      <MapPin className="h-3 w-3 text-[#F68B1F]" />
                      {p.location}
                    </span>
                  </div>
                  <p className="mt-4 text-xl font-normal text-[#222222]">
                    {p.title}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#00000099]">
                    {p.text}
                  </p>
                  <div className="mt-auto border-t border-[#E9E4DF] pt-4 mt-5">
                    <p className="text-[11px] text-[#00000066]">
                      Products Used
                    </p>
                    <p className="mt-1 text-[13px] font-semibold text-[#222222]">
                      {p.products}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom row — 2 horizontal cards */}
        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {bottom.map((p, i) => (
            <div key={p.title} data-reveal style={{ "--d": `${i * 100}ms` }}>
              <div className="group grid h-full grid-cols-1 overflow-hidden rounded-2xl border border-[#E9E4DF] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:grid-cols-[0.8fr_1fr]">
                <div className="relative aspect-[16/10] w-full overflow-hidden sm:aspect-auto sm:min-h-[220px]">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(min-width:1024px) 20vw, (min-width:640px) 40vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col justify-center p-5 sm:p-6">
                  <p className="text-[11px] font-semibold text-[#F68B1F]">
                    {p.tag}
                  </p>
                  <p className="mt-3 text-xl font-normal text-[#222222]">
                    {p.title}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#00000099]">
                    {p.text}
                  </p>
                  <p className="mt-4 text-[12px] text-[#00000080]">
                    {p.products}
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

export default RealProjects;
