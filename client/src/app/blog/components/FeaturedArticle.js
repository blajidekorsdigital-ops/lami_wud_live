// "use client";
// import React, { useEffect, useRef } from "react";
// import Link from "next/link";
// import Image from "next/image";
// import { cloudinary } from "@/assets/Cloudinary";

// const wrapper =
//   "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

// // TODO: add a `blog` group in your Cloudinary file. Falls back to an existing image until then.
// const pick = (k) => cloudinary.blog?.[k] || cloudinary.about.story;

// const article = {
//   slug: "complete-guide-to-choosing-the-right-plywood",
//   category: "Buying Guides",
//   date: "June 2025",
//   readTime: "8 min read",
//   title: "Complete Guide to Choosing the Right Plywood for Your Home",
//   excerpt:
//     "Whether you're building a modular kitchen, designing a wardrobe, or furnishing an entire home, this comprehensive guide walks you through every factor that determines which plywood is right for your specific project — grade, thickness, finish, moisture resistance, and application.",
//   author: "Lami Woods Editorial Team",
//   image: pick("featured"),
// };

// const FeaturedArticle = () => {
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
//         <div
//           data-reveal
//           className="grid grid-cols-1 overflow-hidden rounded-3xl border border-[#E9E4DF] bg-[#F7F5F1] lg:grid-cols-[1.2fr_1fr]"
//         >
//           {/* Image */}
//           <div className="relative aspect-[16/10] w-full lg:aspect-auto lg:min-h-[480px]">
//             <Image
//               src={article.image}
//               alt={article.title}
//               fill
//               sizes="(min-width:1024px) 55vw, 100vw"
//               className="object-cover"
//             />
//           </div>

//           {/* Content */}
//           <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10 xl:p-12">
//             <div className="flex flex-wrap items-center gap-3">
//               <span className="rounded-full bg-[#FEF0DC] px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#F68B1F]">
//                 {article.category}
//               </span>
//               <span className="text-xs text-[#00000080]">
//                 {article.date} · {article.readTime}
//               </span>
//             </div>

//             <h2 className="mt-5 text-2xl sm:text-3xl lg:text-4xl font-semibold leading-[1.2] text-[#222222]">
//               {article.title}
//             </h2>

//             <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#00000099]">
//               {article.excerpt}
//             </p>

//             <div className="mt-6 inline-flex w-fit items-center gap-3 rounded-xl border border-[#E9E4DF] bg-white px-4 py-3">
//               <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F68B1F] text-xs font-normal text-white">
//                 LW
//               </span>
//               <div>
//                 <p className="text-[13px] font-medium text-[#222222]">
//                   {article.author}
//                 </p>
//                 <p className="text-[11px] text-[#00000080]">
//                   Published {article.date}
//                 </p>
//               </div>
//             </div>

//             <div className="mt-6">
//               <Link
//                 href={`/blog/${article.slug}`}
//                 className="inline-block rounded-lg bg-[#F68B1F]/90 px-7 py-3.5 text-sm font-medium tracking-wide text-white whitespace-nowrap transition-colors duration-200 hover:bg-[#F68B1F]"
//               >
//                 Read Full Article →
//               </Link>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default FeaturedArticle;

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

const getFirstParagraph = (html = "") => {
  const match = html.match(/<p\b[^>]*>[\s\S]*?<\/p>/i);

  if (match) return match[0];

  return html.split(/<br\s*\/?>/i)[0];
};

const FeaturedArticle = () => {
  const ref = useRef(null);
  const [article, setArticle] = useState(null);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const res = await api({
          ...SummaryApi.getAllBlogs,
          params: { status: "published" },
        });
        if (res.data?.success) {
          const latestBlog = (res.data.data || [])
            .filter((b) => b.status === "published")
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))[0];

          if (latestBlog) {
            const mapped = mapBlogItem(latestBlog, fallbackImg);
            setArticle({ ...mapped, readTime: mapped.read });
          }
        }
      } catch (err) {
        console.error("Failed to fetch featured article:", err);
      }
    };
    fetchFeatured();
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
  }, [article]);

  if (!article) return null;

  return (
    <section ref={ref} className="bg-white py-16 w-full">
      <div className={wrapper}>
        <div
          data-reveal
          className="grid grid-cols-1 overflow-hidden rounded-3xl border border-[#E9E4DF] bg-[#F7F5F1] lg:grid-cols-[1.2fr_1fr]"
        >
          {/* Image */}
          <div className="relative aspect-[16/10] w-full bg-[#EFECE8] lg:aspect-auto lg:min-h-[480px]">
            {article.image ? (
              <Image
                src={article.image}
                alt={article.title}
                fill
                unoptimized
                sizes="(min-width:1024px) 55vw, 100vw"
                className="object-cover"
              />
            ) : null}
          </div>

          {/* Content */}
          <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10 xl:p-12">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-[#FEF0DC] px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#F68B1F]">
                {article.category}
              </span>
              <span className="text-xs text-[#00000080]">
                {article.date} · {article.readTime}
              </span>
            </div>

            <h2 className="mt-5 text-2xl sm:text-3xl lg:text-4xl font-semibold leading-[1.2] text-[#222222]">
              {article.title}
            </h2>

            <p
              className="mt-5 text-sm sm:text-base leading-relaxed text-[#00000099] [&_b]:font-bold [&_strong]:font-bold [&_i]:italic [&_em]:italic [&_u]:underline line-clamp-4"
              dangerouslySetInnerHTML={{
                __html: getFirstParagraph(article.excerpt),
              }}
            />

            <div className="mt-6 inline-flex w-fit items-center gap-3 rounded-xl border border-[#E9E4DF] bg-white px-4 py-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F68B1F] text-xs font-normal text-white">
                LW
              </span>
              <div>
                <p className="text-[13px] font-medium text-[#222222]">
                  {article.author}
                </p>
                <p className="text-[11px] text-[#00000080]">
                  Published {article.date}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <Link
                href={`/blog/${article.id}`}
                className="inline-block rounded-lg bg-[#F68B1F]/90 px-7 py-3.5 text-sm font-medium tracking-wide text-white whitespace-nowrap transition-colors duration-200 hover:bg-[#F68B1F]"
              >
                Read Full Article →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedArticle;
