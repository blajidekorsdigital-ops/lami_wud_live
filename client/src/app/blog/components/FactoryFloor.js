// "use client";
// import React, { useEffect, useRef } from "react";
// import Link from "next/link";
// import Image from "next/image";
// import { cloudinary } from "@/assets/Cloudinary";

// const wrapper =
//   "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

// // TODO: add a `blog` group in your Cloudinary file. Falls back to an existing image until then.
// const pick = (k) => cloudinary.blog?.[k] || cloudinary.about.story;

// const posts = [
//   {
//     title: "Inside Our Manufacturing Process",
//     text: "A detailed look at the nine production stages behind every Lami Woods board — from raw material to finished product.",
//     href: "/blog/inside-our-manufacturing-process",
//     image: pick("factory1"),
//   },
//   {
//     title: "How Quality Inspection Works",
//     text: "Seven quality checkpoints, tested instruments, and the standards every board must meet before dispatch.",
//     href: "/blog/how-quality-inspection-works",
//     image: pick("factory2"),
//   },
//   {
//     title: "Raw Material Selection",
//     text: "Why we source ~20% of our materials from Bengaluru and how incoming inspection protects product consistency.",
//     href: "/blog/raw-material-selection",
//     image: pick("factory3"),
//   },
//   {
//     title: "2–3 Day Processing: How We Do It",
//     text: "The workflow and logistics that allow Lami Woods to process and dispatch orders within 2–3 working days.",
//     href: "/blog/2-3-day-processing",
//     image: pick("factory4"),
//   },
// ];

// const FactoryFloor = () => {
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
//     <section ref={ref} className="bg-[#3A2624] py-16 w-full">
//       <div className={wrapper}>
//         <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
//           <h2
//             data-reveal
//             className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-[#F68B1F]"
//           >
//             Factory Floor
//           </h2>
//           <div data-reveal style={{ "--d": "80ms" }}>
//             <Link
//               href="/manufacturing"
//               className="inline-block rounded-lg border border-white/30 px-6 py-3 text-sm font-medium tracking-wide text-white whitespace-nowrap transition-colors duration-200 hover:bg-white hover:text-[#3A2624]"
//             >
//               View Manufacturing →
//             </Link>
//           </div>
//         </div>

//         <div className="mt-10 md:mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
//           {posts.map((p, i) => (
//             <div key={p.title} data-reveal style={{ "--d": `${i * 80}ms` }}>
//               <Link
//                 href={p.href}
//                 className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.07] transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.12]"
//               >
//                 <div className="relative aspect-[16/10] w-full overflow-hidden">
//                   <Image
//                     src={p.image}
//                     alt={p.title}
//                     fill
//                     sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
//                     className="object-cover transition-transform duration-700 group-hover:scale-105"
//                   />
//                 </div>
//                 <div className="flex flex-1 flex-col p-5">
//                   <p className="text-lg font-normal leading-snug text-white">
//                     {p.title}
//                   </p>
//                   <p className="mt-3 text-[13px] leading-relaxed text-white/60">
//                     {p.text}
//                   </p>
//                   <span className="mt-auto pt-5 text-xs font-semibold text-[#F68B1F]">
//                     Read Article →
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

// export default FactoryFloor;

"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { cloudinary } from "@/assets/Cloudinary";
import { mapBlogItem } from "@/utils/blogMapper";
import SummaryApi from "@/common/SummaryApi";
import api from "@/common/apiClient";

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

const fallbackImg = cloudinary.about.story;

const FactoryFloor = () => {
  const ref = useRef(null);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchFactoryPosts = async () => {
      try {
        const res = await api({
          ...SummaryApi.getAllBlogs,
          params: { status: "published" },
        });
        if (res.data?.success) {
          const all = (res.data.data || [])
            .filter((b) => b.status === "published")
            .map((b) => mapBlogItem(b, fallbackImg));

          const manufacturing = all.filter(
            (b) =>
              b.category?.toLowerCase().includes("manufacturing") ||
              b.tags.some((t) => t.toLowerCase().includes("factory")),
          );

          setPosts((manufacturing.length ? manufacturing : all).slice(0, 4));
        }
      } catch (err) {
        console.error("Failed to fetch factory posts:", err);
      }
    };
    fetchFactoryPosts();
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
  }, [posts]);

  return (
    <section ref={ref} className="bg-[#3A2624] py-16 w-full">
      <div className={wrapper}>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <h2
            data-reveal
            className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-[#F68B1F]"
          >
            Factory Floor
          </h2>
          <div data-reveal style={{ "--d": "80ms" }}>
            <Link
              href="/manufacturing"
              className="inline-block rounded-lg border border-white/30 px-6 py-3 text-sm font-medium tracking-wide text-white whitespace-nowrap transition-colors duration-200 hover:bg-white hover:text-[#3A2624]"
            >
              View Manufacturing →
            </Link>
          </div>
        </div>

        <div className="mt-10 md:mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {posts.map((p, i) => (
            <div key={p.id} data-reveal style={{ "--d": `${i * 80}ms` }}>
              <Link
                href={`/blog/${p.id}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.07] transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.12]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-white/5">
                  {p.image ? (
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      unoptimized
                      sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : null}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-lg font-normal leading-snug text-white">
                    {p.title}
                  </p>
                  <p className="mt-3 text-[13px] leading-relaxed text-white/60">
                    {p.excerpt}
                  </p>
                  <span className="mt-auto pt-5 text-xs font-semibold text-[#F68B1F]">
                    Read Article →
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

export default FactoryFloor;