// "use client";
// import React, { useEffect, useRef, useState } from "react";
// import Link from "next/link";

// const wrapper =
//   "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

// // Converts whatever your API returns into the shape the card needs.
// // Change the field names here if your API uses different ones.
// const defaultMap = (a) => ({
//   id: a.id ?? a._id ?? a.slug,
//   slug: a.slug ?? a.id ?? a._id,
//   title: a.title ?? "",
//   excerpt: a.excerpt ?? a.description ?? a.summary ?? "",
//   category: a.category?.name ?? a.category ?? "",
//   readTime: a.readTime ?? a.read_time ?? "",
//   image: resolveImage(a.image?.url ?? a.image ?? a.thumbnail ?? a.coverImage),
// });

// // Works with URL strings AND static imports (import Img from "...webp" -> Img.src)
// const resolveImage = (img) =>
//   !img ? "" : typeof img === "string" ? img : img.src ?? "";

// // Accepts: [ ... ] or { data: [ ... ] } or { articles: [ ... ] } or { blogs: [ ... ] }
// const extractList = (json) =>
//   Array.isArray(json)
//     ? json
//     : json?.data ?? json?.articles ?? json?.blogs ?? json?.items ?? [];

// /**
//  * Reusable dynamic articles section
//  *
//  * Props:
//  *  - title, highlight   : heading (highlight is the orange part)
//  *  - bg                 : Tailwind bg class, e.g. "bg-white"
//  *  - endpoint           : API URL to fetch articles from   (OR)
//  *  - articles           : pass data directly (skips fetching)
//  *  - limit              : max cards to show (default 4)
//  *  - basePath           : card link = `${basePath}/${slug}` (default "/blog")
//  *  - buttonLabel/Href   : top-right button (hidden if href not given)
//  *  - mapArticle         : optional custom mapper for your API fields
//  */
// const ArticlesSection = ({
//   title = "Make an",
//   highlight = "Informed Choice",
//   bg = "bg-white",
//   endpoint,
//   articles: articlesProp,
//   limit = 4,
//   basePath = "/blog",
//   buttonLabel = "View All Articles →",
//   buttonHref,
//   mapArticle = defaultMap,
// }) => {
//   const ref = useRef(null);
//   const [articles, setArticles] = useState(articlesProp || []);
//   const [loading, setLoading] = useState(!articlesProp && !!endpoint);
//   const [error, setError] = useState(false);

//   // Fetch dynamically
//   useEffect(() => {
//     if (articlesProp || !endpoint) return;
//     const controller = new AbortController();

//     (async () => {
//       try {
//         setLoading(true);
//         setError(false);
//         const res = await fetch(endpoint, { signal: controller.signal });
//         if (!res.ok) throw new Error("Request failed");
//         const json = await res.json();
//         setArticles(extractList(json));
//       } catch (err) {
//         if (err.name !== "AbortError") setError(true);
//       } finally {
//         if (!controller.signal.aborted) setLoading(false);
//       }
//     })();

//     return () => controller.abort();
//   }, [endpoint, articlesProp]);

//   // Reveal animation - re-runs when data arrives so new cards get observed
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
//   }, [articles, loading, error]);

//   const list = articles.slice(0, limit).map(mapArticle);

//   // Hide whole section if nothing to show (after loading)
//   if (!loading && !error && list.length === 0) return null;

//   return (
//     <section ref={ref} className={`${bg} py-16 w-full`}>
//       <div className={wrapper}>
//         {/* Header */}
//         <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
//           <h2
//             data-reveal
//             className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-[#222222]"
//           >
//             {title} <span className="text-[#F68B1F]">{highlight}</span>
//           </h2>

//           {buttonHref && (
//             <div data-reveal style={{ "--d": "80ms" }}>
//               <Link
//                 href={buttonHref}
//                 className="inline-block rounded-lg border border-[#5A302F] px-5 py-2.5 text-xs font-medium tracking-wide text-[#5A302F] transition-colors duration-200 hover:bg-[#5A302F] hover:text-white whitespace-nowrap"
//               >
//                 {buttonLabel}
//               </Link>
//             </div>
//           )}
//         </div>

//         {/* Error */}
//         {error && (
//           <p className="mt-12 text-center text-sm text-[#00000099]">
//             Unable to load articles right now. Please try again later.
//           </p>
//         )}

//         {/* Loading skeleton */}
//         {loading && (
//           <div className="mt-10 md:mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
//             {Array.from({ length: limit }).map((_, i) => (
//               <div
//                 key={i}
//                 className="animate-pulse overflow-hidden rounded-2xl border border-[#E9E4DF] bg-white"
//               >
//                 <div className="aspect-[16/9] w-full bg-[#F1EDE8]" />
//                 <div className="space-y-3 p-5">
//                   <div className="h-3 w-1/3 rounded bg-[#F1EDE8]" />
//                   <div className="h-5 w-4/5 rounded bg-[#F1EDE8]" />
//                   <div className="h-3 w-full rounded bg-[#F1EDE8]" />
//                   <div className="h-3 w-2/3 rounded bg-[#F1EDE8]" />
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}

//         {/* Cards */}
//         {!loading && !error && (
//           <div className="mt-10 md:mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
//             {list.map((a, i) => (
//               <div key={a.id ?? i} data-reveal style={{ "--d": `${(i % 4) * 80}ms` }}>
//                 <Link
//                   href={`${basePath}/${a.slug}`}
//                   className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E9E4DF] bg-white transition-shadow duration-300 hover:shadow-xl"
//                 >
//                   <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F1EDE8]">
//                     {a.image && (
//                       // eslint-disable-next-line @next/next/no-img-element
//                       <img
//                         src={a.image}
//                         alt={a.title}
//                         loading="lazy"
//                         className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
//                       />
//                     )}
//                   </div>

//                   <div className="flex flex-1 flex-col p-5">
//                     <div className="flex items-center justify-between gap-3">
//                       <span className="text-[10px] font-semibold uppercase tracking-widest text-[#F68B1F]">
//                         {a.category}
//                       </span>
//                       {a.readTime && (
//                         <span className="shrink-0 text-[11px] text-[#00000066]">
//                           {typeof a.readTime === "number"
//                             ? `${a.readTime} min read`
//                             : a.readTime}
//                         </span>
//                       )}
//                     </div>

//                     <p className="mt-4 text-lg font-normal leading-snug text-[#222222] line-clamp-2">
//                       {a.title}
//                     </p>
//                     <p className="mt-3 text-[13px] leading-relaxed text-[#00000099] line-clamp-3">
//                       {a.excerpt}
//                     </p>

//                     <span className="mt-auto pt-5 text-xs font-semibold text-[#F68B1F]">
//                       Read Article →
//                     </span>
//                   </div>
//                 </Link>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </section>
//   );
// };

// export default ArticlesSection;

// /* ---------------- USAGE ----------------

// // 1) Fetch from your API
// <ArticlesSection
//   title="Make an"
//   highlight="Informed Choice"
//   endpoint="/api/articles?limit=4"        // or full backend URL
//   buttonHref="/blog"
//   bg="bg-white"
// />

// // 2) Different bg + heading, no button
// <ArticlesSection
//   title="Latest"
//   highlight="Insights"
//   endpoint={`${process.env.NEXT_PUBLIC_API_URL}/blogs`}
//   bg="bg-[#F8F6F2]"
// />

// // 3) Pass data directly (e.g. fetched in a server component)
// <ArticlesSection articles={data} buttonHref="/blog" />

// // Example API response (any of these shapes work):
// // [{ "_id": "1", "slug": "how-to-choose-plywood", "title": "...",
// //    "excerpt": "...", "category": "Buying Guide", "readTime": 5,
// //    "image": "https://.../img.webp" }]

// // If your API uses different field names, pass a mapper:
// // mapArticle={(a) => ({ id: a.id, slug: a.url_key, title: a.name, excerpt: a.short_desc,
// //                       category: a.type, readTime: a.minutes, image: a.cover })}
// */

"use client";
import React, { useEffect, useRef } from "react";
import Link from "next/link";

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

// Works with URL strings AND static imports (import Img from "...webp" -> Img.src)
const resolveImage = (img) =>
  !img ? "" : typeof img === "string" ? img : (img.src ?? "");

// Converts whatever your API returns into the shape the card needs.
const defaultMap = (a) => {
  const firstText = a.content?.find((c) => c.type === "text")?.text ?? "";
  const totalWords = (a.content || [])
    .map((c) => c.text || c.items?.join(" ") || "")
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  return {
    id: a._id ?? a.id,
    title: a.title ?? "",
    excerpt: a.excerpt ?? a.description ?? a.summary ?? firstText,
    category: a.category?.name ?? a.category ?? "",
    readTime:
      a.readTime ??
      a.read_time ??
      (totalWords ? Math.max(1, Math.ceil(totalWords / 200)) : ""),
    image: resolveImage(
      a.heroimage?.url ??
        a.image?.url ??
        a.image ??
        a.thumbnail ??
        a.coverImage,
    ),
  };
};

const ArticlesSection = ({
  title = "Make an",
  highlight = "Informed Choice",
  bg = "bg-white",
  articles = [],
  limit = 4,
  basePath = "/blog",
  buttonLabel = "View All Articles →",
  buttonHref,
  mapArticle = defaultMap,
}) => {
  const ref = useRef(null);
  const list = (articles || []).slice(0, limit).map(mapArticle);

  // Reveal animation - re-runs when props data arrives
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
  }, [list.length]);

  if (list.length === 0) return null;

  return (
    <section ref={ref} className={`${bg} py-16 w-full`}>
      <div className={wrapper}>
        {/* Header */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <h2
            data-reveal
            className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-[#222222]"
          >
            {title} <span className="text-[#F68B1F]">{highlight}</span>
          </h2>

          {buttonHref && (
            <div data-reveal style={{ "--d": "80ms" }}>
              <Link
                href={buttonHref}
                className="inline-block rounded-lg border border-[#5A302F] px-5 py-2.5 text-xs font-medium tracking-wide text-[#5A302F] transition-colors duration-200 hover:bg-[#5A302F] hover:text-white whitespace-nowrap"
              >
                {buttonLabel}
              </Link>
            </div>
          )}
        </div>

        {/* Cards */}
        <div className="mt-10 md:mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {list.map((a, i) => (
            <div
              key={a.id ?? i}
              data-reveal
              style={{ "--d": `${(i % 4) * 80}ms` }}
            >
              <Link
                href={`${basePath}/${a.id}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E9E4DF] bg-white transition-shadow duration-300 hover:shadow-xl"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F1EDE8]">
                  {a.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={a.image}
                      alt={a.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[10px] font-semibold uppercase tracking-widest text-[#F68B1F]">
                      {a.category}
                    </span>
                    {a.readTime && (
                      <span className="shrink-0 text-[11px] text-[#00000066]">
                        {typeof a.readTime === "number"
                          ? `${a.readTime} min read`
                          : a.readTime}
                      </span>
                    )}
                  </div>

                  <p className="mt-4 text-lg font-normal leading-snug text-[#222222] line-clamp-2">
                    {a.title}
                  </p>
                  <div
                    className="mt-3 text-[13px] leading-relaxed text-[#00000099] line-clamp-3 [&_b]:font-bold [&_strong]:font-bold [&_i]:italic [&_em]:italic [&_u]:underline"
                    dangerouslySetInnerHTML={{ __html: a.excerpt || "" }}
                  />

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

export default ArticlesSection;
