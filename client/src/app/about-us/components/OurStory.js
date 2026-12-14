"use client";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import { cloudinary } from "@/assets/Cloudinary";
const StoryImg = cloudinary.about.story;

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

const features = [
  {
    title: "Quality-Focused Manufacturing",
    text: "Focused on quality at every stage.",
  },
  {
    title: "Practical Furniture Solutions",
    text: "Boards designed for everyday furniture needs.",
  },
  {
    title: "Consistent Decorative Finishes",
    text: "Uniform finishes across every board.",
  },
  {
    title: "Designed for Modern Applications",
    text: "Suitable for modern furniture and interiors.",
  },
];

const OurStory = () => {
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 xl:gap-20 items-center">

          {/* Image */}
          <div data-reveal className="relative order-1">
            <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-[7/8] w-full overflow-hidden rounded-2xl">
              <Image
                src={StoryImg}
                alt="LamiWud story"
                fill
                sizes="(min-width:1024px) 50vw, 100vw"
                className="object-contain"
              />
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-5 right-0 sm:-right-3 rounded-xl bg-white px-6 py-4 shadow-[0_10px_35px_rgba(0,0,0,0.12)] border border-[#E9E4DF]">
              <p className="text-2xl sm:text-3xl font-normal text-[#F68B1F] leading-tight">
                15+ Years
              </p>
              <p className="mt-1 text-[11px] sm:text-xs font-normal text-[#00000080]">
                Industry Experience
              </p>
            </div>
          </div>

          {/* Content */}
          <div className="order-2">
            <div data-reveal className="flex items-center gap-3 mb-4">
              <span className="h-px w-7 bg-[#F68B1F]" />
              <span className="text-xs font-semibold uppercase tracking-widest text-[#F68B1F]">
                Our Story
              </span>
            </div>

            <h2
              data-reveal
              style={{ "--d": "80ms" }}
              className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-[#222222]"
            >
              WHAT’S INSIDE
              <span className="block">
                <span className="text-[#F68B1F]">MATTERS.</span>
              </span>
            </h2>

            <div
              data-reveal
              style={{ "--d": "160ms" }}
              className="mt-6 space-y-5"
            >
              <p className="text-sm sm:text-base font-normal leading-relaxed text-[#00000099]">
                Walk into a finished kitchen, open a wardrobe, or look at a
                beautifully designed TV unit. What do you notice first? The
                colour, the woodgrain, the texture, and the way everything comes
                together.
              </p>

              <p className="text-sm sm:text-base font-normal leading-relaxed text-[#00000099]">
                But there is something you don&apos;t see - the board underneath
                it all. And that is where our story begins.
              </p>

              <p className="text-sm sm:text-base font-normal leading-relaxed text-[#00000099]">
                For more than 15 years, we have been working with wood-based
                boards, the material that forms the foundation of furniture and
                interiors. We believe a beautiful surface catches your eye, but
                the material underneath makes the difference.
              </p>

              <div className="pt-2">
                <h3 className="text-lg sm:text-xl font-semibold text-[#222222]">
                  WE START WITH WHAT’S INSIDE.
                </h3>

                <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-[#00000099]">
                  At LAMIWUD, we work with 100% wood-based boards, including
                  Particle Board, MDF and HMR/HDHMR, selected for different
                  furniture and interior applications.
                </p>

                <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-[#00000099]">
                  We combine these core materials with decorative surfaces to
                  create prelaminated boards that bring together ready-to-use
                  convenience and modern design.
                </p>

                <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-[#00000099]">
                  For manufacturers, it means less finishing time. For
                  designers, it means more decor choices. For interior projects,
                  it means bringing material, function and aesthetics together.
                </p>

                <p className="mt-3 text-sm sm:text-base font-semibold leading-relaxed text-[#222222]">
                  It means getting the foundation right.
                </p>
              </div>

              <div className="pt-2">
                <h3 className="text-lg sm:text-xl font-semibold text-[#222222]">
                  15+ YEARS OF LEARNING THE MATERIAL
                </h3>

                <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-[#00000099]">
                  We have worked closely with the furniture and interior
                  industry across Southern India, understanding materials,
                  applications, manufacturing and customer expectations. This
                  experience has taught us to see a board as more than just a
                  product.
                </p>
              </div>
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
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurStory;
