"use client";
import React, { useEffect, useRef } from "react";

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

const team = [
  {
    initials: "LW",
    bg: "bg-[#F68B1F]",
    role: "Founder & Managing Director",
    text: "Leading LamiWud since founding, with 20+ years in the timber and panel industry.",
  },
  {
    initials: "HM",
    bg: "bg-[#6B3532]",
    role: "Head of Manufacturing",
    text: "Oversees production quality, process efficiency, and manufacturing innovation at our Chennai plant.",
  },
  {
    initials: "HD",
    bg: "bg-[#3A2624]",
    role: "Head of Design & Products",
    text: "Curates the 100+ design collection and leads new product development aligned with interior design trends.",
  },
  {
    initials: "HC",
    bg: "bg-[#8A5430]",
    role: "Head of Customer Relations",
    text: "Manages relationships with architects, designers, and trade partners across Tamil Nadu.",
  },
];

const Leadership = () => {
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
        <div className="text-center">
          <div data-reveal className="flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-7 bg-[#F68B1F]" />
            <span className="text-xs font-semibold uppercase tracking-widest text-[#F68B1F]">
              Leadership
            </span>
            <span className="h-px w-7 bg-[#F68B1F]" />
          </div>

          <h2
            data-reveal
            style={{ "--d": "80ms" }}
            className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-[#222222]"
          >
            The Team Behind
            <span className="block text-[#F68B1F]">LamiWud</span>
          </h2>
        </div>

        <div className="mt-12 md:mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {team.map((t, i) => (
            <div key={t.initials} data-reveal style={{ "--d": `${i * 100}ms` }}>
              <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E9E4DF] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div
                  className={`relative flex h-[140px] sm:h-[150px] xl:h-[160px] items-center justify-center ${t.bg}`}
                >
                  <span className="flex h-20 w-20 items-center justify-center rounded-full border border-white/40 bg-white/20 text-2xl font-normal text-white backdrop-blur-sm transition-transform duration-500 group-hover:scale-110">
                    {t.initials}
                  </span>
                </div>
                <div className="flex-1 p-6">
                  <p className="text-lg font-normal leading-snug text-[#222222]">
                    {t.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#00000099]">
                    {t.text}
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

export default Leadership;