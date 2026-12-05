"use client";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { cloudinary } from "@/assets/Cloudinary";
import { MapPin, Truck } from "lucide-react";
const MapImg = cloudinary.contactPage.map;

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

const cities = [
  "Chennai",
  "Coimbatore",
  "Madurai",
  "Salem",
  "Trichy",
  "Tirunelveli",
  "Vellore",
  "Erode",
  "Thanjavur",
  "Dindigul",
  "Karur",
  "Namakkal",
  "Hosur",
  "Kanchipuram",
  "Cuddalore",
  "Ramanathapuram",
];

const ServiceCoverage = () => {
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
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-12 xl:gap-16 items-center">
          {/* Left */}
          <div className="order-2 lg:order-1">
            <div data-reveal className="flex items-center gap-3 mb-4">
              <span className="h-px w-7 bg-[#F68B1F]" />
              <span className="text-xs font-semibold uppercase tracking-widest text-[#F68B1F]">
                Service Coverage
              </span>
            </div>

            <h2
              data-reveal
              style={{ "--d": "80ms" }}
              className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-[#222222]"
            >
              Supplying Premium
              <span className="block text-[#F68B1F]">Across Tamil Nadu</span>
            </h2>

            <p
              data-reveal
              style={{ "--d": "160ms" }}
              className="mt-6 max-w-[640px] text-sm sm:text-base font-normal leading-relaxed text-[#00000099]"
            >
              Manufactured in Chennai and delivered efficiently to residential,
              commercial, and architectural projects across Tamil Nadu.
            </p>

            <div
              data-reveal
              style={{ "--d": "220ms" }}
              className="mt-8 flex flex-wrap gap-2.5 max-w-[680px]"
            >
              {cities.map((c) => (
                <span
                  key={c}
                  className="rounded-full border border-[#E9E4DF] bg-white px-4 py-2 text-[13px] font-medium text-[#222222] transition-colors duration-200 hover:border-[#F68B1F] hover:text-[#F68B1F]"
                >
                  {c}
                </span>
              ))}
            </div>

            <div
              data-reveal
              style={{ "--d": "300ms" }}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <div className="flex items-center gap-3 rounded-xl bg-[#FEF0DC] px-5 py-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white">
                  <MapPin
                    size={20}
                    strokeWidth={1.8}
                    className="text-[#F68B1F]"
                  />
                </span>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-[#F68B1F]">
                    Manufactured
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#222222]">
                    Chennai, Tamil Nadu
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-[#E9E4DF] bg-white px-5 py-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FEF0DC]">
                  <Truck
                    size={20}
                    strokeWidth={1.8}
                    className="text-[#F68B1F]"
                  />
                </span>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-[#00000080]">
                    Delivery
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#222222]">
                    All of Tamil Nadu
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Map card */}
          <div
            data-reveal
            style={{ "--d": "120ms" }}
            className="order-1 lg:order-2 rounded-3xl border border-[#E9E4DF] bg-white p-6 sm:p-8 shadow-[0_10px_40px_rgba(0,0,0,0.05)]"
          >
            <div className="relative mx-auto aspect-[4/4.2] w-full max-w-[460px]">
              <Image
                src={MapImg}
                alt="Tamil Nadu delivery map"
                fill
                sizes="(min-width:1024px) 40vw, 90vw"
                className="object-contain"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#00000099]">
              <span className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#F68B1F]" />
                Manufacturing Unit
              </span>
              <span className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#8A6A6A]" />
                Delivery Cities
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceCoverage;
