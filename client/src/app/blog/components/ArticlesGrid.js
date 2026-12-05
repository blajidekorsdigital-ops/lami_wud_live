// "use client";
// import React, { useEffect, useMemo, useRef, useState } from "react";
// import Link from "next/link";
// import Image from "next/image";
// import { Search } from "lucide-react";
// import { cloudinary } from "@/assets/Cloudinary";

// const wrapper =
//   "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

// // TODO: add a `blog` group in your Cloudinary file. Falls back to an existing image until then.
// const pick = (k) => cloudinary.blog?.[k] || cloudinary.about.story;

// const categories = [
//   "All",
//   "Buying Guides",
//   "Product Guides",
//   "Applications",
//   "Interior Design",
//   "Manufacturing",
//   "Maintenance",
//   "Trends",
// ];

// const articles = [
//   {
//     slug: "how-to-choose-the-right-plywood-for-your-home",
//     category: "Buying Guides",
//     date: "June 2025",
//     read: "6 min read",
//     title: "How to Choose the Right Plywood for Your Home",
//     excerpt:
//       "A step-by-step guide to selecting the correct grade, thickness, and finish for every room in your home — kitchens, wardrobes, living spaces, and more.",
//     image: pick("grid1"),
//   },
//   {
//     slug: "understanding-plywood-thickness",
//     category: "Product Guides",
//     date: "June 2025",
//     read: "5 min read",
//     title: "Understanding Plywood Thickness: A Complete Guide",
//     excerpt:
//       "From 4mm to 25mm — learn which thickness is right for each application, structural requirement, and furniture type.",
//     image: pick("grid2"),
//   },
//   {
//     slug: "best-plywood-for-modular-kitchens",
//     category: "Applications",
//     date: "May 2025",
//     read: "7 min read",
//     title: "Best Plywood for Modular Kitchens",
//     excerpt:
//       "Moisture resistance, screw-holding strength, and surface finish — what to look for when specifying plywood for modular kitchen cabinetry.",
//     image: pick("grid3"),
//   },
//   {
//     slug: "choosing-plywood-for-wardrobes",
//     category: "Applications",
//     date: "May 2025",
//     read: "5 min read",
//     title: "Choosing Plywood for Wardrobes Furniture",
//     excerpt:
//       "Dimensional stability, veneer quality, and aesthetic finish — everything you need to know before building bedroom storage.",
//     image: pick("grid4"),
//   },
//   {
//     slug: "waterproof-vs-standard-plywood",
//     category: "Product Guides",
//     date: "April 2025",
//     read: "6 min read",
//     title: "Waterproof vs Standard Plywood: Which Do You Need?",
//     excerpt:
//       "Understand the difference between WR-grade and standard plywood and how to specify the right board for wet or humid environments.",
//     image: pick("grid5"),
//   },
//   {
//     slug: "modern-interior-design-trends-2025",
//     category: "Interior Design",
//     date: "April 2025",
//     read: "4 min read",
//     title: "Modern Interior Design Trends for 2025",
//     excerpt:
//       "From warm oak tones to matte finishes and feature wall panels — the wood-based interior trends shaping Tamil Nadu homes this year.",
//     image: pick("grid6"),
//   },
//   {
//     slug: "plywood-surface-finish-guide",
//     category: "Product Guides",
//     date: "March 2025",
//     read: "5 min read",
//     title: "Plywood Surface Finish Guide: Matte, Satin & Glossy",
//     excerpt:
//       "A detailed comparison of plywood surface finishes — how they look, how they perform, for your specific project.",
//     image: pick("grid7"),
//   },
// ];

// const ArticleCard = ({ a, featured = false }) => (
//   <Link
//     href={`/blog/${a.slug}`}
//     className={`group grid h-full overflow-hidden rounded-2xl border border-[#E9E4DF] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
//       featured ? "sm:grid-cols-[1fr_1fr]" : "grid-rows-[auto_1fr]"
//     }`}
//   >
//     <div
//       className={`relative w-full overflow-hidden ${
//         featured ? "aspect-[16/10] sm:aspect-auto sm:min-h-[320px]" : "aspect-[16/10]"
//       }`}
//     >
//       <Image
//         src={a.image}
//         alt={a.title}
//         fill
//         sizes={featured ? "(min-width:1024px) 25vw, 100vw" : "(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"}
//         className="object-cover transition-transform duration-700 group-hover:scale-105"
//       />
//     </div>

//     <div className="flex flex-col p-5">
//       <div className="flex flex-wrap items-center gap-2 text-[10px]">
//         <span className="font-semibold uppercase tracking-wider text-[#F68B1F]">
//           {a.category}
//         </span>
//         <span className="text-[#00000066]">
//           {a.date} · {a.read}
//         </span>
//       </div>
//       <p
//         className={`mt-3 font-normal leading-snug text-[#222222] ${
//           featured ? "text-xl sm:text-2xl" : "text-lg"
//         }`}
//       >
//         {a.title}
//       </p>
//       <p className="mt-3 text-[13px] leading-relaxed text-[#00000099]">
//         {a.excerpt}
//       </p>
//       <span className="mt-auto pt-5">
//         <span className="inline-block rounded-md border border-[#F68B1F] px-4 py-2 text-xs font-medium text-[#F68B1F] transition-colors duration-200 group-hover:bg-[#F68B1F] group-hover:text-white">
//           Read More →
//         </span>
//       </span>
//     </div>
//   </Link>
// );

// const ArticlesGrid = () => {
//   const ref = useRef(null);
//   const [active, setActive] = useState("All");
//   const [query, setQuery] = useState("");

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
//       { threshold: 0.1 },
//     );
//     els.forEach((el) => io.observe(el));
//     return () => io.disconnect();
//   }, []);

//   const filtered = useMemo(() => {
//     const q = query.trim().toLowerCase();
//     return articles
//       .filter((a) => active === "All" || a.category === active)
//       .filter(
//         (a) =>
//           !q ||
//           a.title.toLowerCase().includes(q) ||
//           a.excerpt.toLowerCase().includes(q),
//       );
//   }, [active, query]);

//   return (
//     <section ref={ref} className="bg-white py-16 w-full">
//       <div className={wrapper}>
//         {/* Filter bar */}
//         <div
//           data-reveal
//           className="flex flex-col gap-4 rounded-2xl border border-[#E9E4DF] bg-[#F7F5F1] p-4 sm:p-5 lg:flex-row lg:flex-wrap lg:items-center"
//         >
//           <div className="relative w-full lg:w-[240px]">
//             <Search className="pointer-events-none absolute left-4 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#00000066]" />
//             <input
//               type="text"
//               value={query}
//               onChange={(e) => setQuery(e.target.value)}
//               placeholder="Search articles..."
//               className="w-full rounded-full border border-[#E9E4DF] bg-white py-2.5 pl-10 pr-4 text-xs text-[#222222] outline-none transition-colors placeholder:text-[#00000066] focus:border-[#F68B1F]"
//             />
//           </div>

//           <div className="flex flex-wrap gap-2">
//             {categories.map((c) => (
//               <button
//                 key={c}
//                 type="button"
//                 onClick={() => setActive(c)}
//                 className={`rounded-full border px-4 py-2 text-[11px] font-medium transition-colors duration-200 ${
//                   active === c
//                     ? "border-[#F68B1F] bg-[#F68B1F] text-white"
//                     : "border-[#E9E4DF] bg-white text-[#222222] hover:border-[#F68B1F] hover:text-[#F68B1F]"
//                 }`}
//               >
//                 {c}
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* Grid */}
//         {filtered.length ? (
//           <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
//             {filtered.map((a, i) => (
//               <div
//                 key={a.slug}
//                 data-reveal
//                 style={{ "--d": `${(i % 4) * 70}ms` }}
//                 className={i === 0 ? "sm:col-span-2" : ""}
//               >
//                 <ArticleCard a={a} featured={i === 0} />
//               </div>
//             ))}
//           </div>
//         ) : (
//           <p className="py-20 text-center text-sm text-[#00000080]">
//             No articles match your search.
//           </p>
//         )}
//       </div>
//     </section>
//   );
// };

// export default ArticlesGrid;

"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search } from "lucide-react";
import { cloudinary } from "@/assets/Cloudinary";
import { mapBlogItem } from "@/utils/blogMapper";
import api from "@/common/apiClient";
import SummaryApi from "@/common/SummaryApi";

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

const fallbackImg = cloudinary.about.story;

const ArticleCard = ({ a, featured = false }) => (
  <Link
    href={`/blog/${a.id}`}
    className={`group grid h-full overflow-hidden rounded-2xl border border-[#E9E4DF] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
      featured ? "sm:grid-cols-[1fr_1fr]" : "grid-rows-[auto_1fr]"
    }`}
  >
    <div
      className={`relative w-full overflow-hidden bg-[#F7F5F1] ${
        featured
          ? "aspect-[16/10] sm:aspect-auto sm:min-h-[320px]"
          : "aspect-[16/10]"
      }`}
    >
      {a.image ? (
        <Image
          src={a.image}
          alt={a.title}
          fill
          unoptimized
          sizes={
            featured
              ? "(min-width:1024px) 25vw, 100vw"
              : "(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
          }
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      ) : null}
    </div>

    <div className="flex flex-col p-5">
      <div className="flex flex-wrap items-center gap-2 text-[10px]">
        <span className="font-semibold uppercase tracking-wider text-[#F68B1F]">
          {a.category}
        </span>
        <span className="text-[#00000066]">
          {a.date} · {a.read}
        </span>
      </div>
      <p
        className={`mt-3 font-normal leading-snug text-[#222222] ${
          featured ? "text-xl sm:text-2xl" : "text-lg"
        }`}
      >
        {a.title}
      </p>
      <p
        className="mt-3 text-[13px] leading-relaxed text-[#00000099] line-clamp-3 [&_b]:font-bold [&_strong]:font-bold [&_i]:italic [&_em]:italic [&_u]:underline"
        dangerouslySetInnerHTML={{ __html: a.excerpt }}
      />
      <span className="mt-auto pt-5">
        <span className="inline-block rounded-md border border-[#F68B1F] px-4 py-2 text-xs font-medium text-[#F68B1F] transition-colors duration-200 group-hover:bg-[#F68B1F] group-hover:text-white">
          Read More →
        </span>
      </span>
    </div>
  </Link>
);

const ArticlesGrid = () => {
  const ref = useRef(null);
  const [active, setActive] = useState("All");
  const [query, setQuery] = useState("");
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await api({
          ...SummaryApi.getAllBlogs,
          params: { status: "published" },
        });
        if (res.data?.success) {
          const list = (res.data.data || [])
            .filter((b) => b.status === "published")
            .map((b) => mapBlogItem(b, fallbackImg));
          setArticles(list);
        }
      } catch (err) {
        console.error("Failed to fetch blogs:", err);
      }
    };
    fetchBlogs();
  }, []);

  const categories = useMemo(
    () => ["All", ...new Set(articles.map((a) => a.category).filter(Boolean))],
    [articles],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles
      .filter((a) => active === "All" || a.category === active)
      .filter(
        (a) =>
          !q ||
          a.title.toLowerCase().includes(q) ||
          a.excerpt.toLowerCase().includes(q),
      );
  }, [articles, active, query]);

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
      { threshold: 0.1 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [filtered]);

  return (
    <section ref={ref} className="bg-white py-8 w-full">
      <div className={wrapper}>
        {/* Filter bar */}
        <div
          data-reveal
          className="flex flex-col gap-4 rounded-2xl border border-[#E9E4DF] bg-[#F7F5F1] p-4 sm:p-5 lg:flex-row lg:flex-wrap lg:items-center"
        >
          <div className="relative w-full lg:w-[240px]">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#00000066]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full rounded-full border border-[#E9E4DF] bg-white py-2.5 pl-10 pr-4 text-xs text-[#222222] outline-none transition-colors placeholder:text-[#00000066] focus:border-[#F68B1F]"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setActive(c)}
                className={`rounded-full border px-4 py-2 text-[11px] font-medium transition-colors duration-200 ${
                  active === c
                    ? "border-[#F68B1F] bg-[#F68B1F] text-white"
                    : "border-[#E9E4DF] bg-white text-[#222222] hover:border-[#F68B1F] hover:text-[#F68B1F]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {filtered.length ? (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((a, i) => (
              <div
                key={a.id}
                data-reveal
                style={{ "--d": `${(i % 4) * 70}ms` }}
                className={i === 0 ? "sm:col-span-2" : ""}
              >
                <ArticleCard a={a} featured={i === 0} />
              </div>
            ))}
          </div>
        ) : (
          <p className="py-20 text-center text-sm text-[#00000080]">
            No articles match your search.
          </p>
        )}
      </div>
    </section>
  );
};

export default ArticlesGrid;
