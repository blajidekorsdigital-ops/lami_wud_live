"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  AlignLeft,
  Layers,
  PenTool,
  Star,
  Heart,
  Droplet,
  Shield,
  BadgeCheck,
  Home,
  Package,
  Box,
  Hexagon,
  Zap,
  LayoutGrid,
  Tv,
  BedDouble,
  Armchair,
  Briefcase,
  Archive,
  BookOpen,
  Library,
  ChefHat,
  Gem,
  Download,
} from "lucide-react";
import EnquiryModal from "@/components/EnquiryModal";

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

// Icon names used in the data file -> lucide components
const ICONS = {
  AlignLeft,
  Layers,
  PenTool,
  Star,
  Heart,
  Droplet,
  Shield,
  BadgeCheck,
  Home,
  Package,
  Box,
  Hexagon,
  Zap,
  LayoutGrid,
  Tv,
  BedDouble,
  Armchair,
  Briefcase,
  Archive,
  BookOpen,
  Library,
  ChefHat,
  Gem,
};

const Icon = ({ name, size = 16, className = "" }) => {
  const C = ICONS[name] || Star;
  return <C size={size} strokeWidth={1.7} className={className} />;
};

const IconGrid = ({ items }) => (
  <ul className="grid grid-cols-2 min-[420px]:grid-cols-4 gap-x-2 gap-y-4">
    {items.map((it) => (
      <li key={it.label} className="flex flex-col items-center text-center">
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F68B1F]/40 bg-white text-[#F68B1F]">
          <Icon name={it.icon} size={16} />
        </span>
        <span className="mt-2 text-[11px] leading-tight text-[#444444]">
          {it.label}
        </span>
      </li>
    ))}
  </ul>
);

const BoardBlock = ({ board, index, onOpenModal }) => {
  const num = String(index + 1).padStart(2, "0");

  return (
    <article data-reveal className="overflow-hidden bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr]">
        {/* LEFT: details */}
        <div className="bg-[#F8F6F2] p-6 sm:p-8 lg:border-r lg:border-[#E9E4DF] flex flex-col">
          <div className="flex items-center gap-3">
            <span className="flex h-9 min-w-9 items-center justify-center rounded-md bg-[#F68B1F] px-2 text-sm font-semibold text-white">
              {num}
            </span>
            <Icon name={board.icon} size={18} className="text-[#F68B1F]" />
          </div>

          <h3 className="mt-5 text-2xl md:text-3xl font-semibold leading-tight text-[#222222]">
            {board.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#00000099]">
            {board.description}
          </p>

          <div className="mt-6">
            <IconGrid items={board.features} />
          </div>

          <div className="mt-6 border-t border-[#E9E4DF] pt-4">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-[#00000066]">
              Best For
            </p>
            <div className="mt-4">
              <IconGrid items={board.bestFor} />
            </div>
          </div>

          <div className="mt-auto flex flex-col gap-3 pt-8 min-[420px]:flex-row min-[420px]:flex-wrap">
            <Link
              href={board.href}
              className="inline-flex items-center justify-center bg-[#F68B1F]/90 hover:bg-[#F68B1F] text-white text-xs font-semibold tracking-wide px-5 py-3 rounded-lg transition-colors duration-200 whitespace-nowrap"
            >
              Explore {board.title} →
            </Link>
            <button
              type="button"
              onClick={onOpenModal}
              className="inline-flex items-center justify-center gap-2 bg-white border border-[#E9E4DF] text-[#222222] hover:border-[#F68B1F] hover:text-[#F68B1F] text-xs font-semibold tracking-wide px-5 py-3 rounded-lg transition-colors duration-200 whitespace-nowrap cursor-pointer"
            >
              Download Details
              <Download size={13} />
            </button>
          </div>
        </div>

        {/* RIGHT: image + specs */}
        <div className="flex flex-col">
          <div className="relative aspect-[16/9] lg:aspect-[16/7.5] w-full overflow-hidden">
            <Image
              src={board.image}
              alt={board.title}
              fill
              sizes="(min-width:1024px) 55vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="space-y-5 p-6 sm:p-8">
            {/* Thickness */}
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-[#222222]">
                Thickness Options
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {board.thickness.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-[#E9E4DF] bg-white px-3 py-1.5 text-xs font-medium text-[#444444] transition-colors duration-200 hover:border-[#F68B1F] hover:bg-[#F68B1F] hover:text-white cursor-pointer"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-[#222222]">
                Available Sizes
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {board.sizes.map((s) => (
                  <span
                    key={s}
                    className="rounded-md border border-[#E9E4DF] bg-white px-3 py-1.5 text-xs font-medium text-[#444444]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Core + colours */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-[auto_1fr] sm:gap-8">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-widest text-[#222222]">
                  Core
                </p>
                <div className="mt-3 flex items-center gap-2.5">
                  <span
                    className="h-6 w-6 shrink-0 rounded border border-[#E9E4DF]"
                    style={{ backgroundColor: board.coreColor }}
                  />
                  <span className="text-xs text-[#444444]">{board.core}</span>
                </div>
              </div>

              <div className="sm:border-l sm:border-[#E9E4DF] sm:pl-8">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-[#222222]">
                  Colours &amp; Finishes
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {board.colours.map((c) => (
                    <span
                      key={c}
                      className="h-5 w-5 rounded-full ring-1 ring-black/10"
                      style={{ backgroundColor: c }}
                    />
                  ))}
                  <p className="ml-1 text-[11px] font-semibold text-[#F68B1F]">
                    + More
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

const mapProductToBoard = (p) => ({
  _id: p.category?._id || p._id,

  title: p.category?.name || p.productName || "",
  slug: p.category?.slug || p.slug,

  icon: "Layers",

  description:
    p.category?.description ||
    p.whatIsSection?.paragraphs?.[0] ||
    p.heroTag ||
    "",

  features:
    p.category?.features?.slice(0, 4).map((item) => ({
      label: item,
      icon: "Star",
    })) || [],

  bestFor:
    p.category?.bestFor?.slice(0, 4).map((item) => ({
      label: item,
      icon: "LayoutGrid",
    })) || [],

  thickness: p.category?.thicknessOptions || p.specsSection?.thicknesses || [],

  sizes: p.category?.availableSizes || p.specsSection?.sizes || [],

  core: p.category?.core?.name || "Wood Based Core",

  coreColor: p.category?.core?.color || "#C8A97E",

  colours: p.category?.colors?.map((c) => c.hex) || [],

  image: p.category?.image?.url || p.specsSection?.image?.url,

  href: `/products/${p.category?.slug || p.slug}`,
});

/**
 * Props:
 *  - boards : array of board objects (see boardsData.js)
 *  - bg     : Tailwind bg class for the section
 */
const BoardShowcase = ({ rawBoards = [], bg = "bg-white" }) => {
  const boards = rawBoards.map(mapProductToBoard);
  const ref = useRef(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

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
      { threshold: 0.1 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [boards]);

  if (!boards || boards.length === 0) return null;

  return (
    <>
      <section ref={ref} className={`${bg} py-16 w-full`}>
        <div className={`${wrapper} space-y-6 md:space-y-8`}>
          {boards.map((b, i) => (
            <BoardBlock
              key={b._id || b.title}
              board={b}
              index={i}
              onOpenModal={() => setIsModalOpen(true)}
            />
          ))}
        </div>
      </section>

      {/* Global Backdrop Modal for this Section */}
      <EnquiryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
};

export default BoardShowcase;
