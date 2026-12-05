"use client";
import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { cloudinary } from "@/assets/Cloudinary";

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

// TODO: map images to your actual Cloudinary keys
const products = [
  {
    title: "Decorative Plywood",
    applications: "Wardrobes · Living Rooms · Feature Walls",
    spec: "9mm / 12mm · Multiple Finishes",
    href: "/products",
    image: cloudinary.blogPage.productOne,
  },
  {
    title: "Commercial Grade",
    applications: "Offices · Retail · Institutional",
    spec: "18mm / 25mm · Matte & Satin",
    href: "/products",
    image: cloudinary.blogPage.productTwo,
  },
  {
    title: "WR Grade Plywood",
    applications: "Kitchens · Bathrooms · Humid Spaces",
    spec: "12mm / 18mm · Multiple Finishes",
    href: "/products",
    image: cloudinary.blogPage.productThree,
  },
];

const ReadyToOrder = () => {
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
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <h2
            data-reveal
            className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-[#222222]"
          >
            Ready to <span className="text-[#F68B1F]">Order?</span>
          </h2>

          <div data-reveal style={{ "--d": "80ms" }}>
            <Link
              href="/products"
              className="inline-block rounded-lg border border-[#5A302F] px-6 py-3 text-sm font-medium tracking-wide text-[#5A302F] whitespace-nowrap transition-colors duration-200 hover:bg-[#5A302F] hover:text-white"
            >
              View All Products →
            </Link>
          </div>
        </div>

        <div className="mt-10 md:mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <div
              key={p.title}
              data-reveal
              style={{ "--d": `${(i % 3) * 100}ms` }}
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
                  <p className="text-xl font-normal text-[#222222]">
                    {p.title}
                  </p>

                  <div className="mt-3 space-y-1.5 text-[13px] leading-relaxed text-[#00000099]">
                    <p>
                      <span className="font-semibold text-[#222222]">
                        Applications:
                      </span>{" "}
                      {p.applications}
                    </p>
                    <p>
                      <span className="font-semibold text-[#222222]">
                        Spec:
                      </span>{" "}
                      {p.spec}
                    </p>
                  </div>

                  <div className="mt-auto pt-6">
                    <Link
                      href={p.href}
                      className="inline-block rounded-md border border-[#F68B1F] px-5 py-2.5 text-xs font-medium tracking-wide text-[#F68B1F] transition-colors duration-200 hover:bg-[#F68B1F] hover:text-white"
                    >
                      Explore Product →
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

export default ReadyToOrder;