/* eslint-disable @next/next/no-img-element */
import React from "react";
import CardActions from "@/components/common/CardActions";

const fmtDate = (d) =>
  new Date(d).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

// Strips HTML tags (b, i, u, div, br...) so the card shows plain text
const stripHtml = (html = "") =>
  String(html)
    .replace(/<(br|\/div|\/p)\s*\/?>/gi, " ")
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();

export default function BlogCard({ blog, onEdit, onDelete, onPreview }) {
  const published = blog.status === "Published";
  const description = stripHtml(blog.description);

  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-line bg-white shadow-sm">
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#efe9e2]">
        {blog.image ? (
          <img
            src={blog.image}
            alt={blog.title}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-[11px] text-[#00000066]">
            No hero image
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <span className="text-[9px] font-semibold uppercase tracking-wider text-brand">
          {blog.category}
        </span>
        <h3 className="mt-2 text-xl font-semibold leading-snug text-brand-brown line-clamp-2">
          {blog.title}
        </h3>
        {description && (
          <p className="mt-2 text-[13px] leading-relaxed text-[#444] line-clamp-2 break-words">
            {description}
          </p>
        )}

        {blog.tags.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1">
            {blog.tags.slice(0, 3).map((t) => (
              <span key={t} className="rounded-full bg-surface px-2 py-0.5 text-[10px] text-[#444]">
                #{t}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto flex items-center justify-between gap-2 pt-4">
          <span className="text-[10px] text-[#00000066]">
            {fmtDate(blog.date)} • {blog.readMinutes} min read
          </span>
          <span
            className={`shrink-0 rounded-full px-3 py-1 text-[10px] font-medium ${
              published ? "bg-brand/10 text-brand" : "bg-gray-100 text-gray-500"
            }`}
          >
            {blog.status}
          </span>
        </div>
      </div>

      <div className="px-4 pb-4">
        <CardActions onEdit={onEdit} onDelete={onDelete} onPreview={onPreview} />
      </div>
    </div>
  );
}