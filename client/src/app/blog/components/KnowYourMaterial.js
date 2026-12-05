// "use client";
// import React, { useEffect, useRef } from "react";
// import Link from "next/link";
// import Image from "next/image";
// import { cloudinary } from "@/assets/Cloudinary";

// const wrapper =
//   "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

// // TODO: add a `blog` group in your Cloudinary file. Falls back to an existing image until then.
// const pick = (k) => cloudinary.blog?.[k] || cloudinary.about.story;

// const guides = [
//   {
//     title: "Understanding Thickness Options",
//     text: "What each thickness does structurally and aesthetically — and when to use 9mm vs 18mm vs 25mm.",
//     href: "/blog/understanding-thickness-options",
//     image: pick("guideThickness"),
//   },
//   {
//     title: "Colour Customisation Guide",
//     text: "Lami Woods' full colour range explained — from natural oak tones to contemporary dark veneers.",
//     href: "/blog/colour-customisation-guide",
//     image: pick("guideColour"),
//   },
//   {
//     title: "Surface Finish Types",
//     text: "Matte, satin, glossy, textured — how each finish behaves in different light conditions and environments.",
//     href: "/blog/surface-finish-types",
//     image: pick("guideFinish"),
//   },
//   {
//     title: "Applications by Room",
//     text: "Which boards work best for kitchens, wardrobes, living rooms, offices, and hospitality spaces.",
//     href: "/blog/applications-by-room",
//     image: pick("guideRoom"),
//   },
//   {
//     title: "Technical Specifications",
//     text: "Density, bond strength, moisture resistance, and dimensional tolerances for every product category.",
//     href: "/blog/technical-specifications",
//     image: pick("guideSpecs"),
//   },
//   {
//     title: "Maintenance & Care Tips",
//     text: "How to clean, protect, and maintain plywood surfaces for lasting beauty and structural integrity.",
//     href: "/blog/maintenance-and-care-tips",
//     image: pick("guideCare"),
//   },
// ];

// const KnowYourMaterial = () => {
//   const ref = useRef(null);

//   useEffect(() => {
//     const els = ref.current?.querySelectorAll("[data-reveal]");
//     if (!els?.length) return;
//     const io = new IntersectionObserver(
//       (entries) =>
//         entries.forEach((e) => {
//           if (e.isIntersecting) {
//             e.target.classList.add("is-visible");
//             io.unobserve(e.target);
//           }
//         }),
//       { threshold: 0.15 },
//     );
//     els.forEach((el) => io.observe(el));
//     return () => io.disconnect();
//   }, []);

//   return (
//     <section ref={ref} className="bg-white py-16 w-full">
//       <div className={wrapper}>
//         <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between md:gap-10">
//           <h2
//             data-reveal
//             className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-[#222222]"
//           >
//             Know Your <span className="text-[#F68B1F]">Material</span>
//           </h2>
//           <p
//             data-reveal
//             style={{ "--d": "80ms" }}
//             className="max-w-[340px] text-sm leading-relaxed text-[#00000099] md:mt-2"
//           >
//             Technical guides to help you understand the full capabilities and
//             specifications of Lami Woods plywood.
//           </p>
//         </div>

//         <div className="mt-10 md:mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
//           {guides.map((g, i) => (
//             <div
//               key={g.title}
//               data-reveal
//               style={{ "--d": `${(i % 3) * 80 + Math.floor(i / 3) * 60}ms` }}
//             >
//               <Link
//                 href={g.href}
//                 className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E9E4DF] bg-[#F7F5F1] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
//               >
//                 <div className="relative aspect-[16/10] w-full overflow-hidden">
//                   <Image
//                     src={g.image}
//                     alt={g.title}
//                     fill
//                     sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
//                     className="object-cover transition-transform duration-700 group-hover:scale-105"
//                   />
//                 </div>
//                 <div className="flex flex-1 flex-col p-5 sm:p-6">
//                   <p className="text-lg font-normal text-[#222222]">
//                     {g.title}
//                   </p>
//                   <p className="mt-3 text-[13px] leading-relaxed text-[#00000099]">
//                     {g.text}
//                   </p>
//                   <span className="mt-auto pt-5 text-xs font-semibold text-[#F68B1F]">
//                     Read Guide →
//                   </span>
//                 </div>
//               </Link>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default KnowYourMaterial;

"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { cloudinary } from "@/assets/Cloudinary";
import { mapBlogItem } from "@/utils/blogMapper";
import api from "@/common/apiClient";
import SummaryApi from "@/common/SummaryApi";

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

const fallbackImg = cloudinary.about.story;

const KnowYourMaterial = () => {
  const ref = useRef(null);
  const [guides, setGuides] = useState([]);

  useEffect(() => {
    const fetchGuides = async () => {
      try {
        const res = await api({
          ...SummaryApi.getAllBlogs,
          params: { status: "published" },
        });
        if (res.data?.success) {
          const all = (res.data.data || [])
            .filter((b) => b.status === "published")
            .map((b) => mapBlogItem(b, fallbackImg));

          const materialGuides = all.filter(
            (b) =>
              b.category?.toLowerCase().includes("guide") ||
              b.tags.some((t) => t.toLowerCase().includes("guide")),
          );

          setGuides((materialGuides.length ? materialGuides : all).slice(0, 6));
        }
      } catch (err) {
        console.error("Failed to fetch material guides:", err);
      }
    };
    fetchGuides();
  }, []);

  useEffect(() => {
    const els = ref.current?.querySelectorAll("[data-reveal]:not(.is-visible)");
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
  }, [guides]);

  return (
    <section ref={ref} className="bg-white py-16 w-full">
      <div className={wrapper}>
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between md:gap-10">
          <h2
            data-reveal
            className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-[#222222]"
          >
            Know Your <span className="text-[#F68B1F]">Material</span>
          </h2>
          <p
            data-reveal
            style={{ "--d": "80ms" }}
            className="max-w-[340px] text-sm leading-relaxed text-[#00000099] md:mt-2"
          >
            Technical guides to help you understand the full capabilities and
            specifications of Lami Woods plywood.
          </p>
        </div>

        <div className="mt-10 md:mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {guides.map((g, i) => (
            <div
              key={g.id}
              data-reveal
              style={{ "--d": `${(i % 3) * 80 + Math.floor(i / 3) * 60}ms` }}
            >
              <Link
                href={`/blog/${g.id}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E9E4DF] bg-[#F7F5F1] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EFECE8]">
                  {g.image ? (
                    <Image
                      src={g.image}
                      alt={g.title}
                      fill
                      unoptimized
                      sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : null}
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <p className="text-lg font-normal text-[#222222]">
                    {g.title}
                  </p>
                  <p className="mt-3 text-[13px] leading-relaxed text-[#00000099]">
                    {g.excerpt}
                  </p>
                  <span className="mt-auto pt-5 text-xs font-semibold text-[#F68B1F]">
                    Read Guide →
                  </span>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default KnowYourMaterial;