"use client";
import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Check } from "lucide-react";
import AboutImg from "@/assets/HomeImages/About.webp";

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

const features = [
  {
    title: "100% Wood Base Prelam Boards",
    text: "Made with a wood-based core for reliable furniture applications.",
  },
  {
    title: "Premium Decorative Finishes",
    text: "Available in a wide range of colours, textures and designs.",
  },
  {
    title: "Ready-to-Install Solutions",
    text: "Pre-laminated boards that reduce additional finishing work.",
  },
  {
    title: "Consistent Factory Finish",
    text: "Uniform surface quality and finish across every board.",
  },
  {
    title: "Dimensional Stability",
    text: "Designed to maintain shape and consistency in furniture applications.",
  },
  {
    title: "Faster Lead Time",
    text: "Efficient production processes for quicker order fulfillment.",
  },
];

const About = () => {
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
    <section ref={ref} className="bg-[#F8F6F2] py-16 w-full overflow-hidden">
      <div className={wrapper}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-12 xl:gap-20 items-center">
          {/* Image + badge */}
          <div data-reveal className="relative pb-6 sm:pb-0">
            <div className="relative aspect-[7/8] w-full overflow-hidden rounded-l-2xl">
              <Image
                src={AboutImg}
                alt="LamiWud manufacturing facility"
                fill
                sizes="(min-width:1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>

            <div className="absolute -bottom-0 sm:-bottom-6 right-4 sm:-right-6 xl:-right-10 bg-white border border-[#E9E4DF] rounded-2xl shadow-xl px-6 py-5">
              <p className="text-5xl font-light leading-none text-[#F68B1F]">
                100<span className="text-2xl">+</span>
              </p>
              <p className="mt-2 text-sm font-normal text-[#444444]">
                Premium Designs
              </p>
            </div>
          </div>

          {/* Content */}
          <div>
            <div data-reveal className="flex items-center gap-3 mb-4">
              <span className="h-px w-6 bg-[#F68B1F]" />
              <span className="text-xs font-semibold uppercase tracking-widest text-[#F68B1F]">
                About LAMIWUD
              </span>
            </div>

            <h2
              data-reveal
              style={{ "--d": "80ms" }}
              className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.15] text-[#222222]"
            >
              Building
              <span className="text-[#5A302F]">
                {" "}
                Beautiful <br /> Spaces
              </span>{" "}
              Since Day One
            </h2>

            <div
              data-reveal
              style={{ "--d": "160ms" }}
              className="mt-6 space-y-5"
            >
              <p className="text-sm sm:text-base font-normal leading-relaxed text-[#00000099]">
                At LAMIWUD, we believe every beautiful interior begins with the
                right foundation. Our 100% Wood Base Prelam Boards are
                engineered to deliver exceptional quality, consistent finishes,
                and reliable performance for every furniture project.
              </p>
              <p className="text-sm sm:text-base font-normal leading-relaxed text-[#00000099]">
                Whether you&apos;re creating elegant wardrobes, modular
                kitchens, office workstations, or commercial interiors, our
                boards are designed to save manufacturing time while delivering
                furniture that lasts.
              </p>
            </div>

            <div
              data-reveal
              style={{ "--d": "240ms" }}
              className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5"
            >
              {features.map((f) => (
                <div key={f.title} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FEF0DC]">
                    <Check
                      className="w-3.5 h-3.5 text-[#F68B1F]"
                      strokeWidth={3}
                    />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#222222]">
                      {f.title}
                    </p>
                    <p className="mt-1 text-[13px] text-[#00000080]">
                      {f.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div data-reveal style={{ "--d": "320ms" }} className="mt-9">
              <Link
                href="/about-us"
                className="inline-block bg-[#5A302F] hover:bg-[#3d2b25] text-white text-sm font-medium tracking-wide px-7 py-3.5 rounded-lg transition-colors duration-200 whitespace-nowrap"
              >
                Read More About Us →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
