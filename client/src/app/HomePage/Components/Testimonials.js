"use client";
import React, { useEffect, useRef } from "react";
import { Star } from "lucide-react";

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

const testimonials = [
  {
    initials: "AK",
    avatar: "bg-[#F68B1F]",
    name: "Arjun Krishnamurthy",
    role: "Senior Architect, Chennai",
    text: "Lamiwud consistently delivers boards that meet exacting architectural specifications. The surface uniformity and edge quality are exceptional — I recommend them to every client undertaking premium interior work.",
  },
  {
    initials: "PV",
    avatar: "bg-[#5A302F]",
    name: "Priya Venkataraman",
    role: "Interior Designer",
    text: "The design range is genuinely impressive. I've used their boards across residential and commercial projects and the finish quality has never disappointed. Two-day processing is a lifesaver on tight schedules.",
  },
  {
    initials: "RS",
    avatar: "bg-[#3A2624]",
    name: "Ramesh Subramanian",
    role: "Homeowner, Coimbatore",
    text: "We used Lamiwud for our entire home renovation — wardrobes, kitchen, study. The durability is outstanding and the team was helpful in selecting the right thickness for each application.",
  },
];

const Testimonials = () => {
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
        <h2
          data-reveal
          className="text-center text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-[#222222]"
        >
          What Our Customers <span className="text-[#F68B1F]">Say</span>
        </h2>
        <p className="mt-3 text-sm text-center leading-[1.9] text-[#00000099]">
          Trusted by furniture manufacturers, architects, interior designers,
          and dealers across the industry for<br /> consistent quality and reliable
          performance.
        </p>

        <div className="mt-12 md:mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <div key={t.name} data-reveal style={{ "--d": `${i * 100}ms` }}>
              <div className="flex h-full flex-col rounded-2xl border border-[#E9E4DF] bg-[#F8F6F2] p-6 transition-shadow duration-300 hover:shadow-lg">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, s) => (
                    <Star
                      key={s}
                      size={13}
                      className="fill-[#F68B1F] text-[#F68B1F]"
                    />
                  ))}
                </div>

                <span className="mt-3 block h-8 text-5xl leading-none text-[#F68B1F]/50">
                  “
                </span>

                <p className="mt-3 text-sm italic font-light leading-[1.9] text-[#00000099]">
                  {t.text}
                </p>

                <div className="mt-auto flex items-center gap-3 pt-7">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white ${t.avatar}`}
                  >
                    {t.initials}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#222222]">
                      {t.name}
                    </p>
                    <p className="text-xs text-[#00000080]">{t.role}</p>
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

export default Testimonials;
