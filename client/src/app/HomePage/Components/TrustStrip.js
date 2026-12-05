"use client";

import React, { useEffect, useRef } from "react";
import {
  Check,
  Palette,
  Package,
  Ruler,
  Drama,
  Sparkles,
  Zap,
} from "lucide-react";

const iconMap = {
  Palette,
  Package,
  Ruler,
  Drama,
  Sparkles,
  Zap,
};

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

const TrustStrip = ({ variant = "trust", items = [] }) => {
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

  const gridClass =
    variant === "stats"
      ? "grid grid-cols-2 md:grid-cols-4 divide-x divide-[#E9E4DF]"
      : variant === "features"
        ? "grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 xl:divide-x divide-[#E9E4DF]"
        : "grid grid-cols-1 min-[400px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 xl:divide-x divide-[#E9E4DF]";

  return (
    <section ref={ref} className="w-full bg-white">
      <div className={wrapper}>
        <ul data-reveal className={gridClass}>
          {items.map((item, index) => {
            const Icon = iconMap[item.icon];

            return (
              <li
                key={item.title || item.label || index}
                className={
                  variant === "stats"
                    ? "flex flex-col items-center justify-center text-center px-3 py-8"
                    : variant === "features"
                      ? "flex flex-col items-center justify-center text-center px-3 py-8"
                      : "flex min-w-0 items-center justify-center gap-2 px-3 py-4 text-[13px] 2xl:text-sm font-medium text-[#444444]"
                }
              >
                {variant === "stats" && (
                  <>
                    <p className="text-4xl md:text-5xl font-normal text-[#F68B1F]">
                      {item.value}
                    </p>
                    <p className="mt-2 text-sm font-medium text-[#666666]">
                      {item.label}
                    </p>
                  </>
                )}

                {variant === "features" && (
                  <>
                    {Icon && (
                      <Icon
                        size={25}
                        strokeWidth={1.8}
                        className="mb-3 text-[#F68B1F]"
                      />
                    )}
                    <p className="text-base font-medium text-[#222222]">
                      {item.title}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#666666]">
                      {item.description}
                    </p>
                  </>
                )}

                {variant === "trust" && (
                  <>
                    <Check
                      className="w-4 h-4 shrink-0 text-[#F68B1F]"
                      strokeWidth={2.5}
                    />
                    {item.label}
                  </>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default TrustStrip;
