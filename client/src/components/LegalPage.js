"use client";
import React, { useEffect, useRef } from "react";

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

/**
 * Reusable legal page (Privacy Policy, Terms & Conditions, etc.)
 *
 * Props:
 *  - title:        string
 *  - intro:        string (optional)
 *  - lastUpdated:  string (optional)
 *  - sections:     [{ heading: string, content: (string | { list: string[] })[] }]
 *                  string  -> paragraph
 *                  {list}  -> bullet list
 *  - bg:           tailwind bg class (optional)
 */
const LegalPage = ({
  title,
  intro,
  lastUpdated,
  sections = [],
  bg = "bg-white",
}) => {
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
      { threshold: 0.1 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className={`${bg} py-12 md:py-16 w-full`}>
      <div className={wrapper}>
        <div className="mx-auto max-w-[900px]">
          <h1
            data-reveal
            className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-[#F68B1F]"
          >
            {title}
          </h1>

          {lastUpdated && (
            <p
              data-reveal
              style={{ "--d": "40ms" }}
              className="mt-3 text-xs text-[#00000066]"
            >
              Last updated: {lastUpdated}
            </p>
          )}

          {intro && (
            <p
              data-reveal
              style={{ "--d": "80ms" }}
              className="mt-6 text-sm leading-relaxed text-[#00000099]"
            >
              {intro}
            </p>
          )}

          <div className="mt-8 space-y-7">
            {sections.map((s) => (
              <div key={s.heading} data-reveal>
                <h2 className="text-lg sm:text-xl font-semibold leading-snug text-[#222222]">
                  {s.heading}
                </h2>

                <div className="mt-2 space-y-2">
                  {s.content.map((block, j) =>
                    typeof block === "string" ? (
                      <p
                        key={j}
                        className="text-sm leading-relaxed text-[#00000099]"
                      >
                        {block}
                      </p>
                    ) : (
                      <ul key={j} className="space-y-1.5 py-1">
                        {block.list.map((li) => (
                          <li
                            key={li}
                            className="flex items-start gap-3 text-sm leading-relaxed text-[#00000099]"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F68B1F]" />
                            {li}
                          </li>
                        ))}
                      </ul>
                    ),
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LegalPage;