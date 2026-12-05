// "use client";
// import React, { useEffect, useRef } from "react";
// import Link from "next/link";

// const wrapper =
//   "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

// const topics = [
//   { icon: "📚", title: "Buying Guides", text: "Step-by-step guides to choosing the right plywood for every project.", count: 12, href: "/blog?category=buying-guides" },
//   { icon: "📋", title: "Product Information", text: "Detailed specifications, grades, and technical details for all our boards.", count: 8, href: "/blog?category=product-information" },
//   { icon: "🏠", title: "Applications", text: "Kitchens, wardrobes, offices, hospitality — where each board performs best.", count: 15, href: "/blog?category=applications" },
//   { icon: "✨", title: "Interior Inspiration", text: "Design trends, mood boards, and material pairings for every interior style.", count: 10, href: "/blog?category=interior-inspiration" },
//   { icon: "🏭", title: "Manufacturing", text: "Behind the scenes at our Chennai facility — process, quality, and innovation.", count: 6, href: "/blog?category=manufacturing" },
//   { icon: "🧹", title: "Maintenance", text: "Tips for caring for plywood surfaces and extending product lifespan.", count: 5, href: "/blog?category=maintenance" },
//   { icon: "🏛️", title: "Architecture", text: "How architects and designers specify plywood for large-scale projects.", count: 7, href: "/blog?category=architecture" },
//   { icon: "🏢", title: "Commercial Projects", text: "Case studies and guides for office, retail, and hospitality fit-outs.", count: 9, href: "/blog?category=commercial-projects" },
// ];

// const ArticleTopics = () => {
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
//     <section ref={ref} className="bg-[#F8F6F2] py-16 w-full">
//       <div className={wrapper}>
//         <div className="mx-auto max-w-[680px] text-center">
//           <h2
//             data-reveal
//             className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-[#222222]"
//           >
//             Find Articles <span className="text-[#F68B1F]">by Topic</span>
//           </h2>
//         </div>

//         <div className="mt-12 md:mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 sm:gap-5">
//           {topics.map((t, i) => (
//             <div
//               key={t.title}
//               data-reveal
//               style={{ "--d": `${(i % 4) * 70 + Math.floor(i / 4) * 60}ms` }}
//             >
//               <Link
//                 href={t.href}
//                 className="group flex h-full flex-col rounded-2xl border border-[#E9E4DF] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#F68B1F]/40 hover:shadow-lg"
//               >
//                 <span className="text-3xl leading-none">{t.icon}</span>
//                 <p className="mt-6 text-lg font-normal text-[#222222]">
//                   {t.title}
//                 </p>
//                 <p className="mt-3 text-[13px] leading-relaxed text-[#00000099]">
//                   {t.text}
//                 </p>
//                 <div className="mt-auto flex items-center justify-between pt-6">
//                   <span className="text-xs font-medium text-[#00000099]">
//                     {t.count} articles
//                   </span>
//                   <span className="text-xs font-semibold text-[#F68B1F]">
//                     Explore →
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

// export default ArticleTopics;

"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import api from "@/common/apiClient";
import SummaryApi from "@/common/SummaryApi";

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

const topics = [
  {
    icon: "📚",
    title: "Buying Guides",
    text: "Step-by-step guides to choosing the right plywood for every project.",
    count: 0,
    href: "/blog?category=buying-guides",
  },
  {
    icon: "📋",
    title: "Product Information",
    text: "Detailed specifications, grades, and technical details for all our boards.",
    count: 0,
    href: "/blog?category=product-information",
  },
  {
    icon: "🏠",
    title: "Applications",
    text: "Kitchens, wardrobes, offices, hospitality — where each board performs best.",
    count: 0,
    href: "/blog?category=applications",
  },
  {
    icon: "✨",
    title: "Interior Inspiration",
    text: "Design trends, mood boards, and material pairings for every interior style.",
    count: 0,
    href: "/blog?category=interior-inspiration",
  },
  {
    icon: "🏭",
    title: "Manufacturing",
    text: "Behind the scenes at our Chennai facility — process, quality, and innovation.",
    count: 0,
    href: "/blog?category=manufacturing",
  },
  {
    icon: "🧹",
    title: "Maintenance",
    text: "Tips for caring for plywood surfaces and extending product lifespan.",
    count: 0,
    href: "/blog?category=maintenance",
  },
  {
    icon: "🏛️",
    title: "Architecture",
    text: "How architects and designers specify plywood for large-scale projects.",
    count: 0,
    href: "/blog?category=architecture",
  },
  {
    icon: "🏢",
    title: "Commercial Projects",
    text: "Case studies and guides for office, retail, and hospitality fit-outs.",
    count: 0,
    href: "/blog?category=commercial-projects",
  },
];

const ArticleTopics = () => {
  const ref = useRef(null);
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await api({
          ...SummaryApi.getAllBlogs,
          params: { status: "published" },
        });
        if (res.data?.success) {
          setBlogs(
            (res.data.data || []).filter((b) => b.status === "published"),
          );
        }
      } catch (err) {
        console.error("Failed to fetch topic counts:", err);
      }
    };
    fetchBlogs();
  }, []);

  const dynamicTopics = useMemo(
    () =>
      topics.map((t) => {
        const matchedCount = blogs.filter(
          (b) =>
            b.category?.trim().toLowerCase() === t.title.trim().toLowerCase(),
        ).length;
        return { ...t, count: matchedCount };
      }),
    [blogs],
  );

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
        <div className="mx-auto max-w-[680px] text-center">
          <h2
            data-reveal
            className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-[#222222]"
          >
            Find Articles <span className="text-[#F68B1F]">by Topic</span>
          </h2>
        </div>

        <div className="mt-12 md:mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 sm:gap-5">
          {dynamicTopics.map((t, i) => (
            <div
              key={t.title}
              data-reveal
              style={{ "--d": `${(i % 4) * 70 + Math.floor(i / 4) * 60}ms` }}
            >
              <Link
                href={t.href}
                className="group flex h-full flex-col rounded-2xl border border-[#E9E4DF] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#F68B1F]/40 hover:shadow-lg"
              >
                <span className="text-3xl leading-none">{t.icon}</span>
                <p className="mt-6 text-lg font-normal text-[#222222]">
                  {t.title}
                </p>
                <p className="mt-3 text-[13px] leading-relaxed text-[#00000099]">
                  {t.text}
                </p>
                <div className="mt-auto flex items-center justify-between pt-6">
                  <span className="text-xs font-medium text-[#00000099]">
                    {t.count} {t.count === 1 ? "article" : "articles"}
                  </span>
                  <span className="text-xs font-semibold text-[#F68B1F]">
                    Explore →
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

export default ArticleTopics;