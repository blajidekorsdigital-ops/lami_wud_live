"use client";
import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

const truncateText = (text, maxLength = 90) => {
  if (!text) return "";
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + "...";
};

const ProductRanges = ({ rawProducts = [] }) => {
  const ref = useRef(null);

  const ranges = rawProducts.slice(0, 3).map((p) => ({
    title: p.category?.name || p.productName || "",
    text: p.category?.description || "",
    tags: p.category?.features || [],
    href: `/products/${p.category?.slug || p.slug}`,
    image: p.category?.image?.url || "",
  }));

  const displayRanges = ranges.length > 0 ? ranges : [];

  useEffect(() => {
    const els = ref.current?.querySelectorAll("[data-reveal]");
    if (!els?.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 },
    );

    els.forEach((el) => io.observe(el));

    return () => io.disconnect();
  }, [rawProducts]);

  return (
    <section ref={ref} className="bg-white py-16 w-full">
      <div className={wrapper}>
        <h2
          data-reveal
          className="text-center text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-[#222222]"
        >
          Our Board Solutions, Endless
          <span className="block text-[#F68B1F]">Possibilities</span>
        </h2>

        <div className="mt-12 md:mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {displayRanges.map((r, i) => (
            <div key={r.title} data-reveal style={{ "--d": `${i * 100}ms` }}>
              <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E9E4DF] bg-white transition-shadow duration-300 hover:shadow-xl">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  {r.image && (
                    <Image
                      src={r.image}
                      alt={r.title}
                      fill
                      sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xl font-normal text-[#222222]">
                    {r.title}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#00000099]">
                    {truncateText(r.text, 85)}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {r.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-[#E9E4DF] bg-[#F7F5F1] px-3 py-1 text-[11px] font-medium text-[#5A302F]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto pt-6">
                    <Link
                      href={r.href}
                      className="inline-block rounded-md border border-[#F68B1F] px-5 py-2.5 text-xs font-medium tracking-wide text-[#F68B1F] transition-colors duration-200 hover:bg-[#F68B1F] hover:text-white"
                    >
                      View Products →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Show All / View All Products Button */}
        <div
          data-reveal
          style={{ "--d": "300ms" }}
          className="mt-12 text-center"
        >
          <Link
            href="/products"
            className="inline-flex items-center justify-center rounded-lg bg-[#3A2624] hover:bg-[#5A302F] text-white text-sm font-medium tracking-wide px-8 py-3.5 transition-colors duration-200 shadow-md"
          >
            Show All Products →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProductRanges;
