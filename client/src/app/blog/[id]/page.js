"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import SummaryApi from "@/common/SummaryApi";
import api from "@/common/apiClient";

export const dynamic = "force-dynamic";

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

const renderHeroTitle = (title = "") => {
  if (!title) return null;

  if (title.includes("*")) {
    return title.split(/(\*[^*]+\*)/g).map((part, idx) =>
      part.startsWith("*") && part.endsWith("*") ? (
        <span key={idx} className="text-[#F68B1F]">
          {part.slice(1, -1)}
        </span>
      ) : (
        <React.Fragment key={idx}>{part}</React.Fragment>
      ),
    );
  }

  const words = title.trim().split(/\s+/);

  if (words.length >= 5) {
    const start = Math.floor(words.length / 2) - 1;
    const end = start + 2;

    return (
      <>
        {words.slice(0, start).join(" ")}{" "}
        <span className="text-[#F68B1F]">
          {words.slice(start, end).join(" ")}
        </span>{" "}
        {words.slice(end).join(" ")}
      </>
    );
  }

  return title;
};

const renderBlock = (block, index) => {
  switch (block.type) {
    case "heading": {
      const level = block.level || "h2";

      const sizeClasses = {
        h1: "text-2xl sm:text-[26px]",
        h2: "text-xl sm:text-2xl",
        h3: "text-lg sm:text-xl",
        h4: "text-base sm:text-lg",
      };

      const Tag = ["h1", "h2", "h3", "h4"].includes(level) ? level : "h2";

      return (
        <Tag
          key={index}
          className={`${index === 0 ? "mt-0" : "mt-8"} mb-3 font-semibold leading-snug text-[#F68B1F] ${sizeClasses[level] || sizeClasses.h2}`}
        >
          {block.text}
        </Tag>
      );
    }

    case "text":
      return (
        <div
          key={index}
          className="mb-3 text-sm sm:text-[15px] leading-relaxed text-[#333333] [&_b]:font-bold [&_strong]:font-bold [&_i]:italic [&_em]:italic [&_u]:underline whitespace-pre-line"
          dangerouslySetInnerHTML={{ __html: block.text }}
        />
      );

    case "list": {
      const items = block.items || [];

      if (!items.length) return null;

      if (block.style === "number") {
        return (
          <ol
            key={index}
            className="mb-4 list-decimal space-y-1.5 pl-5 text-sm sm:text-[15px] leading-relaxed text-[#333333] [&_b]:font-bold [&_i]:italic [&_u]:underline"
          >
            {items.map((item, idx) => (
              <li key={idx} dangerouslySetInnerHTML={{ __html: item }} />
            ))}
          </ol>
        );
      }

      return (
        <ul
          key={index}
          className="mb-4 list-disc space-y-1.5 pl-5 text-sm sm:text-[15px] leading-relaxed text-[#333333] [&_b]:font-bold [&_i]:italic [&_u]:underline"
        >
          {items.map((item, idx) => (
            <li key={idx} dangerouslySetInnerHTML={{ __html: item }} />
          ))}
        </ul>
      );
    }

    case "image": {
      const url = block.imageurl?.url;

      if (!url) return null;

      return (
        <div
          key={index}
          className="my-6 relative aspect-[16/9] w-full max-w-3xl overflow-hidden rounded-2xl border border-[#E9E4DF] bg-[#F7F5F1]"
        >
          <Image
            src={url}
            alt={block.text || "Blog image"}
            fill
            unoptimized
            sizes="(min-width:1024px) 768px, 100vw"
            className="object-cover"
          />
        </div>
      );
    }

    case "quote":
      return (
        <blockquote
          key={index}
          className="my-6 rounded-r-xl border-l-4 border-[#F68B1F] bg-[#F8F6F2] px-5 py-4 text-sm sm:text-[15px] italic leading-relaxed text-[#3A2624] [&_b]:font-bold [&_strong]:font-bold [&_u]:underline"
          dangerouslySetInnerHTML={{ __html: block.text }}
        />
      );

    case "proTip":
      return (
        <div
          key={index}
          className="my-6 rounded-xl border border-[#F68B1F]/30 bg-[#FEF0DC]/60 px-5 py-4 text-sm sm:text-[15px] leading-relaxed text-[#222222] [&_b]:font-bold [&_i]:italic [&_u]:underline"
        >
          <span className="font-semibold text-[#F68B1F]">Pro Tip: </span>
          <span dangerouslySetInnerHTML={{ __html: block.text }} />
        </div>
      );

    case "code":
      return (
        <pre
          key={index}
          className="my-6 overflow-x-auto rounded-xl bg-[#222222] p-4 text-xs sm:text-sm text-[#F8F6F2]"
        >
          <code>{block.text}</code>
        </pre>
      );

    case "link":
      return (
        <p key={index} className="mb-3">
          <a
            href={block.href || "#"}
            target={block.buttonTarget || "_self"}
            rel={
              block.buttonTarget === "_blank"
                ? "noopener noreferrer"
                : undefined
            }
            className="text-sm sm:text-[15px] font-medium text-[#F68B1F] underline underline-offset-4 hover:text-[#d97714]"
          >
            {block.text || block.href}
          </a>
        </p>
      );

    case "button":
      return (
        <div key={index} className="my-5">
          <a
            href={block.href || "#"}
            target={block.buttonTarget || "_self"}
            rel={
              block.buttonTarget === "_blank"
                ? "noopener noreferrer"
                : undefined
            }
            className="inline-block rounded-md bg-[#F68B1F] px-5 py-2.5 text-xs sm:text-sm font-medium text-white transition-colors hover:bg-[#e07a14]"
          >
            {block.text || "Learn More"}
          </a>
        </div>
      );

    case "table": {
      const headers = block.tableHeaders || [];
      const rows = block.tableRows || [];

      if (!headers.length && !rows.length) return null;

      return (
        <div key={index} className="my-6 w-full">
          <div className="overflow-x-auto border border-[#E9E4DF]">
            <table className="w-full min-w-[480px] border-collapse text-left text-sm sm:text-[15px]">
              {headers.length > 0 && (
                <thead>
                  <tr className="bg-[#F8F6F2]">
                    {headers.map((header, idx) => (
                      <th
                        key={idx}
                        className="border-b border-[#E9E4DF] px-5 py-3.5 font-semibold text-[#222222]"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
              )}

              <tbody>
                {rows.map((row, rowIdx) => (
                  <tr
                    key={rowIdx}
                    className="border-b border-[#E9E4DF] last:border-b-0"
                  >
                    {row.map((cell, cellIdx) => (
                      <td key={cellIdx} className="px-5 py-3.5 text-[#333333]">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    }

    default:
      return null;
  }
};

const Page = () => {
  const { id } = useParams();
  const router = useRouter();

  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await api({
          url: `${SummaryApi.getBlogById.url}/${id}`,
          method: SummaryApi.getBlogById.method,
        });

        if (
          res.data?.success &&
          res.data?.data &&
          res.data.data.status === "published"
        ) {
          setBlog(res.data.data);
        } else {
          router.replace("/not-found");
        }
      } catch (err) {
        console.error("Failed to fetch blog detail:", err);
        router.replace("/not-found");
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchBlog();
  }, [id, router]);

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="text-sm text-[#F68B1F]">Loading...</p>
      </div>
    );
  }

  if (!blog) return null;

  const heroImage = blog.heroimage?.url || cloudinary.about.story;

  const heroExcerpt = blog.content?.find((c) => c.type === "text")?.text || "";

  const categoryName =
    typeof blog.category === "string"
      ? blog.category
      : blog.category?.name || "JOURNAL";

  return (
    <article className="w-full bg-white">
      {/* Hero Banner */}
      <section className="relative w-full overflow-hidden bg-[#2B1D1A]">
        {heroImage && (
          <Image
            src={heroImage}
            alt={blog.title}
            fill
            priority
            unoptimized
            sizes="100vw"
            className="object-cover"
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-r from-[#3E2A27ED] to-[#FFFFFF00]" />

        <div className={`relative z-10 ${wrapper} py-16 sm:py-20 lg:py-24`}>
          <div className="max-w-xl">
            <span className="block text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F68B1F]">
              {categoryName}
            </span>

            <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.15] text-white">
              {renderHeroTitle(blog.title)}
            </h1>

            {heroExcerpt && (
              <div
                className="mt-4 max-w-md text-xs sm:text-sm leading-relaxed text-white/80 line-clamp-3 [&_b]:font-bold [&_strong]:font-bold [&_i]:italic [&_em]:italic [&_u]:underline"
                dangerouslySetInnerHTML={{ __html: heroExcerpt }}
              />
            )}

            <div className="mt-7">
              <Link
                href="/blog"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#F68B1F] px-4 py-2.5 text-xs font-medium text-white transition-colors duration-200 hover:bg-[#e07a14]"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" />
                <span className="whitespace-nowrap">Back to Blog</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Content Body */}
      <section className="bg-white py-12 sm:py-16 w-full">
        <div className={wrapper}>
          <div className="max-w-7xl mx-auto">
            {blog.content?.length > 0 ? (
              blog.content.map((block, index) => renderBlock(block, index))
            ) : (
              <p className="text-sm text-[#00000080]">
                No content available for this article.
              </p>
            )}
          </div>
        </div>
      </section>
    </article>
  );
};

export default Page;