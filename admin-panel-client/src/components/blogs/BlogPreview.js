"use client";
/* eslint-disable @next/next/no-img-element */
import React, { useEffect } from "react";
import { X, ExternalLink } from "lucide-react";

const fmtDate = (d) =>
  new Date(d).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

// Renders a block the same way the customer site does
function Block({ block }) {
  switch (block.type) {
    case "heading": {
      const Tag = block.level || "h2";
      const sizes = { h1: "text-3xl", h2: "text-2xl", h3: "text-xl", h4: "text-lg" };
      return (
        <Tag className={`${sizes[Tag] || "text-xl"} font-semibold text-[#222] mt-6 mb-2`}>
          {block.text}
        </Tag>
      );
    }

    case "text":
      return (
        <p
          className="text-[15px] leading-relaxed text-[#333] my-3 break-words"
          dangerouslySetInnerHTML={{ __html: block.text }}
        />
      );

    case "quote":
      return (
        <blockquote
          className="border-l-4 border-brand bg-surface px-4 py-3 my-4 italic text-[#444] break-words"
          dangerouslySetInnerHTML={{ __html: block.text }}
        />
      );

    case "proTip":
      return (
        <div className="rounded-lg bg-cream border border-brand/30 px-4 py-3 my-4">
          <p className="text-[11px] font-bold uppercase tracking-wide text-brand mb-1">Pro Tip</p>
          <p
            className="text-sm text-[#444] break-words"
            dangerouslySetInnerHTML={{ __html: block.text }}
          />
        </div>
      );

    case "code":
      return (
        <pre className="rounded-md bg-[#1e1e1e] text-[#e5e5e5] p-4 my-4 overflow-x-auto text-xs font-mono">
          <code>{block.text}</code>
        </pre>
      );

    case "list":
      return block.style === "number" ? (
        <ol className="list-decimal pl-5 my-3 space-y-1 text-[15px] text-[#333]">
          {block.items?.map((it, i) => <li key={i}>{it}</li>)}
        </ol>
      ) : (
        <ul className="list-disc pl-5 my-3 space-y-1 text-[15px] text-[#333]">
          {block.items?.map((it, i) => <li key={i}>{it}</li>)}
        </ul>
      );

    case "image": {
      const src = block.preview || block.imageUrl || block.imageurl?.url;
      if (!src) return null;
      return <img src={src} alt="" className="w-full rounded-lg my-4 object-cover" />;
    }

    case "link":
      return (
        <p className="my-3">
          <a href={block.href} target="_blank" rel="noreferrer" className="text-brand underline font-medium">
            {block.text}
          </a>
        </p>
      );

    case "button":
      return (
        <div className="my-4">
          <a
            href={block.href}
            target={block.buttonTarget || "_self"}
            rel="noreferrer"
            className="inline-block rounded-md bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90"
          >
            {block.text}
          </a>
        </div>
      );

    case "table": {
      const headers = block.headers || block.tableHeaders || [];
      const rows = block.rows || block.tableRows || [];
      return (
        <div className="my-5 overflow-x-auto">
          {(block.caption || block.tableCaption) && (
            <p className="font-semibold text-sm text-[#222] mb-2">
              {block.caption || block.tableCaption}
            </p>
          )}
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-surface">
                {headers.map((h, i) => (
                  <th key={i} className="border border-line px-3 py-2 text-left font-semibold text-[#222]">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, ri) => (
                <tr key={ri} className={ri % 2 ? "bg-surface/40" : ""}>
                  {row.map((cell, ci) => (
                    <td key={ci} className="border border-line px-3 py-2 text-[#444]">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }

    default:
      return null;
  }
}

export default function BlogPreview({ blog, heroPreview, onClose, onOpenLive}) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const heroSrc = heroPreview || blog.image;
  const published = blog.status === "Published";

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-4">
      <div onClick={onClose} className="absolute inset-0 bg-black/50" />

      <div className="relative flex max-h-[94dvh] w-full max-w-[720px] flex-col overflow-hidden rounded-xl bg-white shadow-2xl">
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between gap-3 bg-brand-dark px-5 py-3.5 text-white">
          <div className="flex min-w-0 items-center gap-2">
            <span className="h-2 w-2 shrink-0 rounded-full bg-brand" />
            <p className="truncate text-xs font-medium text-white/80">
              Preview — how this looks to visitors
            </p>
            <span
              className={`shrink-0 rounded-full px-2.5 py-0.5 text-[9px] font-bold uppercase ${
                published ? "bg-brand text-white" : "bg-white/15 text-white/80"
              }`}
            >
              {blog.status}
            </span>
          </div>
          <button onClick={onClose} aria-label="Close" className="shrink-0 rounded p-1 hover:bg-white/10">
            <X size={18} />
          </button>
        </div>

        {/* Scrollable article preview */}
        <div className="flex-1 overflow-y-auto">
          {heroSrc ? (
            <img src={heroSrc} alt={blog.title} className="w-full aspect-[16/7] object-cover" />
          ) : (
            <div className="flex aspect-[16/7] w-full items-center justify-center bg-surface text-xs text-[#00000066]">
              No hero image uploaded
            </div>
          )}

          <div className="px-5 py-6 sm:px-8">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-brand">
              {blog.category || "Uncategorized"}
            </span>
            <h1 className="mt-2 text-2xl font-bold leading-snug text-[#222] sm:text-3xl">
              {blog.title || "Untitled blog"}
            </h1>

            <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-[#00000080]">
              {blog.author && <span>By {blog.author}</span>}
              {blog.date && <span>• {fmtDate(blog.date)}</span>}
              {blog.readMinutes && <span>• {blog.readMinutes} min read</span>}
            </div>

            {blog.tags?.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {blog.tags.map((t) => (
                  <span key={t} className="rounded-full bg-surface px-2.5 py-1 text-[10px] text-[#444]">
                    #{t}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-5 border-t border-line pt-5">
              {blog.content?.length > 0 ? (
                blog.content.map((b, i) => <Block key={i} block={b} />)
              ) : (
                <p className="text-sm text-[#00000066] italic">No content added yet.</p>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex shrink-0 flex-wrap items-center gap-2 border-t border-line bg-white px-5 py-3">
          <button
            onClick={onClose}
            className="h-9 rounded-md border border-line px-5 text-xs font-medium text-[#444] hover:bg-surface"
          >
            Close Preview
          </button>
          {published && onOpenLive && (
            <button
              onClick={onOpenLive}
              className="ml-auto flex h-9 items-center gap-1.5 rounded-md bg-brand-dark px-4 text-xs font-medium text-white hover:opacity-90"
            >
              <ExternalLink size={13} /> View Live on Website
            </button>
          )}
        </div>
      </div>
    </div>
  );
}