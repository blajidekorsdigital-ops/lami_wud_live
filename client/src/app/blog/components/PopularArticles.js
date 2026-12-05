// "use client";
// import React, { useEffect, useRef, useState } from "react";
// import Link from "next/link";
// import Image from "next/image";
// import { cloudinary } from "@/assets/Cloudinary";

// const wrapper =
//   "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

// // TODO: add a `blog` group in your Cloudinary file. Falls back to an existing image until then.
// const pick = (k) => cloudinary.blog?.[k] || cloudinary.about.story;

// const articles = [
//   { slug: "complete-plywood-buying-guide", category: "Buying Guides", read: "6 min read", title: "Complete Plywood Buying Guide", image: pick("popular1") },
//   { slug: "best-plywood-for-kitchens", category: "Applications", read: "7 min read", title: "Best Plywood for Kitchens", image: pick("popular2") },
//   { slug: "waterproof-vs-standard-plywood", category: "Product Guides", read: "6 min read", title: "Waterproof vs Standard Plywood", image: pick("popular3") },
//   { slug: "interior-design-trends-2025", category: "Interior Design", read: "4 min read", title: "Interior Design Trends 2025", image: pick("popular4") },
//   { slug: "surface-finish-comparison", category: "Product Guides", read: "5 min read", title: "Surface Finish Comparison", image: pick("popular5") },
// ];

// // Each tab shows the same articles in a different order (replace with real data/API later)
// const tabs = [
//   { key: "top", label: "Top Reads", order: [0, 1, 2, 3, 4] },
//   { key: "popular", label: "Most Popular", order: [1, 0, 4, 2, 3] },
//   { key: "editors", label: "Editor's Picks", order: [2, 3, 0, 4, 1] },
//   { key: "recent", label: "Recent", order: [4, 3, 2, 1, 0] },
// ];

// const PopularArticles = () => {
//   const ref = useRef(null);
//   const [active, setActive] = useState("top");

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

//   const current = tabs.find((t) => t.key === active) || tabs[0];
//   const list = current.order.map((i) => articles[i]);

//   return (
//     <section ref={ref} className="bg-[#F8F6F2] py-16 w-full">
//       <div className={wrapper}>
//         <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
//           <h2
//             data-reveal
//             className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-[#222222]"
//           >
//             Popular <span className="text-[#F68B1F]">Articles</span>
//           </h2>

//           <div
//             data-reveal
//             style={{ "--d": "80ms" }}
//             className="flex w-full max-w-full overflow-x-auto rounded-xl border border-[#E9E4DF] bg-white p-1.5 md:w-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
//           >
//             {tabs.map((t) => (
//               <button
//                 key={t.key}
//                 type="button"
//                 onClick={() => setActive(t.key)}
//                 className={`rounded-lg px-4 sm:px-5 py-2.5 text-xs font-medium whitespace-nowrap transition-colors duration-200 ${
//                   active === t.key
//                     ? "bg-[#F68B1F] text-white"
//                     : "text-[#222222] hover:text-[#F68B1F]"
//                 }`}
//               >
//                 {t.label}
//               </button>
//             ))}
//           </div>
//         </div>

//         <div className="mt-10 md:mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
//           {list.map((a, i) => (
//             <div
//               key={`${active}-${a.slug}`}
//               data-reveal
//               style={{ "--d": `${i * 60}ms` }}
//               className={`animate-[contentFade_0.5s_ease-out] ${
//                 i === 4 ? "sm:col-span-2 lg:col-span-1" : ""
//               }`}
//             >
//               <Link
//                 href={`/blog/${a.slug}`}
//                 className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E9E4DF] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
//               >
//                 <div className="relative aspect-[16/10] w-full overflow-hidden">
//                   <Image
//                     src={a.image}
//                     alt={a.title}
//                     fill
//                     sizes="(min-width:1024px) 20vw, (min-width:640px) 50vw, 100vw"
//                     className="object-cover transition-transform duration-700 group-hover:scale-105"
//                   />
//                 </div>
//                 <div className="flex flex-1 flex-col p-4">
//                   <div className="flex items-center justify-between gap-2 text-[10px]">
//                     <span className="font-semibold uppercase tracking-wider text-[#F68B1F]">
//                       {a.category}
//                     </span>
//                     <span className="shrink-0 text-[#00000066]">{a.read}</span>
//                   </div>
//                   <p className="mt-3 text-base font-normal leading-snug text-[#222222]">
//                     {a.title}
//                   </p>
//                 </div>
//               </Link>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default PopularArticles;

"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { cloudinary } from "@/assets/Cloudinary";
import { mapBlogItem } from "@/utils/blogMapper";
import api from "@/common/apiClient";
import SummaryApi from "@/common/SummaryApi";

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

const fallbackImg = cloudinary.about.story;

const tabs = [
  { key: "top", label: "Top Reads" },
  { key: "popular", label: "Most Popular" },
  { key: "editors", label: "Editor's Picks" },
  { key: "recent", label: "Recent" },
];

const PopularArticles = () => {
  const ref = useRef(null);
  const [active, setActive] = useState("top");
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    const fetchPopular = async () => {
      try {
        const res = await api({
          ...SummaryApi.getAllBlogs,
          params: { status: "published" },
        });
        if (res.data?.success) {
          const all = (res.data.data || [])
            .filter((b) => b.status === "published")
            .map((b) => mapBlogItem(b, fallbackImg));
          setArticles(all);
        }
      } catch (err) {
        console.error("Failed to fetch popular articles:", err);
      }
    };
    fetchPopular();
  }, []);

  const list = useMemo(() => {
    if (!articles.length) return [];
    const tagged = articles.filter((a) =>
      a.tags.some((t) => t.toLowerCase().includes(active)),
    );
    return (tagged.length ? tagged : articles).slice(0, 5);
  }, [articles, active]);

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
  }, [list]);

  return (
    <section ref={ref} className="bg-[#F8F6F2] py-16 w-full">
      <div className={wrapper}>
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <h2
            data-reveal
            className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-[#222222]"
          >
            Popular <span className="text-[#F68B1F]">Articles</span>
          </h2>

          <div
            data-reveal
            style={{ "--d": "80ms" }}
            className="flex w-full max-w-full overflow-x-auto rounded-xl border border-[#E9E4DF] bg-white p-1.5 md:w-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {tabs.map((t) => (
              <button
                key={t.key}
                type="button"
                onClick={() => setActive(t.key)}
                className={`rounded-lg px-4 sm:px-5 py-2.5 text-xs font-medium whitespace-nowrap transition-colors duration-200 ${
                  active === t.key
                    ? "bg-[#F68B1F] text-white"
                    : "text-[#222222] hover:text-[#F68B1F]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 md:mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {list.map((a, i) => (
            <div
              key={`${active}-${a.id}`}
              data-reveal
              style={{ "--d": `${i * 60}ms` }}
              className={`animate-[contentFade_0.5s_ease-out] ${
                i === 4 ? "sm:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <Link
                href={`/blog/${a.id}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E9E4DF] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EFECE8]">
                  {a.image ? (
                    <Image
                      src={a.image}
                      alt={a.title}
                      fill
                      unoptimized
                      sizes="(min-width:1024px) 20vw, (min-width:640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : null}
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-center justify-between gap-2 text-[10px]">
                    <span className="font-semibold uppercase tracking-wider text-[#F68B1F]">
                      {a.category}
                    </span>
                    <span className="shrink-0 text-[#00000066]">{a.read}</span>
                  </div>
                  <p className="mt-3 text-base font-normal leading-snug text-[#222222]">
                    {a.title}
                  </p>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularArticles;