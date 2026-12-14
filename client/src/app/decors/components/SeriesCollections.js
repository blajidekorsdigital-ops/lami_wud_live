"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Award,
  CircleCheck,
  Droplets,
  Feather,
  Layers,
  Palette,
  ShieldCheck,
  Sprout,
  Star,
} from "lucide-react";
import api from "@/common/apiClient";
import SummaryApi from "@/common/SummaryApi";
import { flattenMaterials } from "@/common/decorMaterials";
import DecorModal from "../[id]/components/DecorModal";

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

// true  -> collections that have 0 designs are hidden
// false -> every collection in the response is shown
const HIDE_EMPTY_COLLECTIONS = true;

const MAX_VARIETIES = 4;
const MAX_FEATURES = 4;

// Optional nicer copy for known collections (matched by name, case-insensitive).
// Any collection NOT listed here still shows, with the generic copy below.
const copyByName = {
  "essential series": {
    sub: "Everyday Elegance",
    title: "Everyday Elegance. Timeless Designs.",
    desc: "Bring natural warmth and effortless style to your spaces with versatile woodgrain designs. A thoughtfully selected collection for creating functional furniture with a timeless appeal.",
  },

  "premium series": {
    sub: "Distinctive Finishes",
    title: "Distinctive Finishes. Elevated Interiors.",
    desc: "Give your interiors a refined identity with premium wood-inspired designs and sophisticated surface textures. Explore distinctive patterns that add depth, character and elegance to every furniture application.",
  },

  "solid series": {
    sub: "Bold Colours",
    title: "Bold Colours. Beautifully Balanced Spaces.",
    desc: "Create striking and sophisticated interiors with Lamiwud's solid colour collection. From subtle neutrals to expressive shades, find colours that complement your design vision.",
  },
};

const genericCopy = (name) => ({
  sub: "Explore the collection",
  title: `Discover the ${name}`,
  desc: `Explore our ${name.toLowerCase()} designs, crafted for modern furniture and interior applications.`,
});

// feature label -> icon (unknown labels get CircleCheck)
const iconFor = (label = "") => {
  const l = label.toLowerCase();

  if (l.includes("scratch")) return Layers;
  if (l.includes("moisture") || l.includes("water")) return Droplets;
  if (l.includes("fade") || l.includes("stain")) return ShieldCheck;
  if (l.includes("natural") || l.includes("woodgrain")) return Sprout;
  if (l.includes("premium") || l.includes("designer")) return Star;
  if (l.includes("smooth") || l.includes("texture")) return Feather;
  if (l.includes("long") || l.includes("performance")) return Award;
  if (l.includes("modern") || l.includes("finish") || l.includes("colour"))
    return Palette;

  return CircleCheck;
};

const slugKey = (s = "") =>
  s
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

/* Turn the API response into the list of sections */
const buildSeries = (data) => {
  const collections = data?.summary?.collections || [];
  const designs = flattenMaterials(data?.designs);

  return collections
    .map((c) => {
      const colDesigns = designs.filter((d) => d.seriesId === c.collectionId);

      const copy =
        copyByName[c.collectionName?.trim().toLowerCase()] ||
        genericCopy(c.collectionName || "Collection");

      // unique feature highlights across this collection's designs
      const feats = [
        ...new Set(colDesigns.flatMap((d) => d.featureHighlights || [])),
      ]
        .slice(0, MAX_FEATURES)
        .map((label) => ({ icon: iconFor(label), label }));

      // ONE space image: first interior image found in this collection
      const spaceImage =
        colDesigns.find((d) => d.interiors[0])?.interiors[0].url || "";

      return {
        key: slugKey(c.collectionName) || c.collectionId,
        collectionId: c.collectionId,
        tab: c.collectionName,
        tabSub: copy.sub,
        tag: c.collectionName?.toUpperCase(),
        title: copy.title,
        desc: copy.desc,
        href: `/decors/${c.collectionId}`,
        count: colDesigns.length,
        spaceImage,
        varieties: colDesigns.slice(0, MAX_VARIETIES).map((d) => ({
          id: d.id,
          name: d.designName,
          image: d.url,
        })),
        features: feats,
      };
    })
    .filter((s) => (HIDE_EMPTY_COLLECTIONS ? s.count > 0 : true));
};

/* ---------- Main ---------- */
const SeriesCollections = () => {
  const ref = useRef(null);
  const [seriesList, setSeriesList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState("");

  const [selectedDesign, setSelectedDesign] = useState(null);
  const [allDesigns, setAllDesigns] = useState([]);

  // Fetch published designs & collections
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await api({
          ...SummaryApi.getAllDesigns,
          params: {
            status: "Published",
            catalogueVisibility: true,
            paginate: false,
          },
        });
        if (cancelled || !res.data?.success) return;
        const responseData = res.data?.data;

        const rawDesigns = flattenMaterials(responseData?.designs);
        setAllDesigns(rawDesigns);

        const list = buildSeries(responseData);
        setSeriesList(list);
        if (list[0]) setActive(list[0].key);
      } catch (error) {
        console.error("Failed to fetch series collections:", error);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Reveal animation - re-runs when the sections arrive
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
  }, [seriesList]);

  // Highlight the tab of the section currently in view
  useEffect(() => {
    const secs = seriesList
      .map((s) => document.getElementById(`series-${s.key}`))
      .filter(Boolean);
    if (!secs.length) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id.replace("series-", ""));
        }),
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );
    secs.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [seriesList]);

  const goTo = (key) => {
    const el = document.getElementById(`series-${key}`);
    if (!el) return;
    setActive(key);
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { offset: -90 });
    } else {
      const y = el.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  // max width grows a little when there are more tabs
  const tabsMax = useMemo(
    () => (seriesList.length > 3 ? "max-w-[960px]" : "max-w-[720px]"),
    [seriesList.length],
  );

  if (loading) {
    return (
      <div className="w-full py-20">
        <div className={wrapper}>
          <div className="h-64 animate-pulse rounded-2xl bg-[#F1EDE8]" />
        </div>
      </div>
    );
  }

  if (!seriesList.length) return null;

  return (
    <div ref={ref} className="w-full">
      {/* Floating filter — overlaps the banner */}
      <div className="relative z-20 -mt-10 sm:-mt-12">
        <div className={wrapper}>
          <div
            data-reveal
            className={`mx-auto flex ${tabsMax} overflow-x-auto overflow-y-hidden rounded-xl bg-white shadow-[0_10px_40px_rgba(0,0,0,0.12)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`}
          >
            {seriesList.map((s) => {
              const isActive = active === s.key;
              return (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => goTo(s.key)}
                  className={`min-w-[120px] flex-1 px-2 py-4 text-center transition-colors duration-300 sm:px-4 sm:py-5 ${
                    isActive
                      ? "bg-[#3A2624] text-white"
                      : "bg-white text-[#222222] hover:bg-[#F7F5F1]"
                  }`}
                >
                  <span className="block text-xs font-semibold capitalize leading-tight sm:text-sm">
                    {s.tab}
                  </span>
                  <span
                    className={`mt-1 hidden text-[11px] leading-snug sm:block ${
                      isActive ? "text-white/70" : "text-[#00000080]"
                    }`}
                  >
                    {s.tabSub}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Series sections */}
      {seriesList.map((s, idx) => (
        <section
          key={s.key}
          id={`series-${s.key}`}
          className={`w-full pb-16 ${idx === 0 ? "pt-16 md:pt-20" : "pt-16"} ${
            idx % 2 === 0 ? "bg-white" : "bg-[#F8F6F2]"
          }`}
        >
          <div className={wrapper}>
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.85fr_1.5fr_1.2fr] lg:gap-8 xl:gap-12">
              {/* Left — text */}
              <div>
                <div data-reveal className="mb-4 flex items-center gap-3">
                  <span className="h-px w-7 bg-[#F68B1F]" />
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#F68B1F]">
                    {s.tag}
                  </span>
                </div>

                <h2
                  data-reveal
                  style={{ "--d": "80ms" }}
                  className="text-2xl md:text-3xl font-semibold leading-[1.25] text-[#222222]"
                >
                  {s.title}
                </h2>

                <p
                  data-reveal
                  style={{ "--d": "160ms" }}
                  className="mt-4 max-w-[360px] text-sm font-normal leading-relaxed text-[#00000099]"
                >
                  {s.desc}
                </p>

                <div data-reveal style={{ "--d": "220ms" }} className="mt-6">
                  <Link
                    href={s.href}
                    className="inline-block rounded-md border border-[#F68B1F] px-5 py-2.5 text-xs font-medium tracking-wide text-[#F68B1F] transition-colors duration-200 hover:bg-[#F68B1F] hover:text-white"
                  >
                    View Full Collection →
                  </Link>
                </div>
              </div>

              {/* Middle — 4 varieties (no carousel / arrows) + features */}
              <div data-reveal style={{ "--d": "120ms" }} className="min-w-0">
                <p className="mb-4 text-[11px] font-semibold uppercase tracking-widest text-[#222222]">
                  Our Varieties
                </p>

                <div className="grid grid-cols-4 gap-3">
                  {/* {s.varieties.map((v) => (
                    <div key={v.id}>
                      <div className="group relative aspect-[1/2] w-full overflow-hidden rounded-lg border border-[#E9E4DF] bg-[#F7F5F1]">
                        <Image
                          src={v.image}
                          alt={v.name}
                          fill
                          unoptimized
                          sizes="(min-width:1024px) 10vw, 22vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                      <p className="mt-2.5 text-center text-[11px] font-medium capitalize leading-tight text-[#222222]">
                        {v.name}
                      </p>
                    </div>
                  ))} */}
                  {s.varieties.map((v) => {
                    // Find the full design object from allDesigns to pass into the modal
                    const fullDesignObj = allDesigns.find(
                      (d) => String(d.id) === String(v.id),
                    );

                    return (
                      <div
                        key={v.id}
                        onClick={() =>
                          fullDesignObj && setSelectedDesign(fullDesignObj)
                        }
                        className="cursor-pointer group"
                      >
                        <div className="relative aspect-[1/2] w-full overflow-hidden rounded-lg border border-[#E9E4DF] bg-[#F7F5F1]">
                          <Image
                            src={v.image}
                            alt={v.name}
                            fill
                            unoptimized
                            sizes="(min-width:1024px) 10vw, 22vw"
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        </div>
                        <p className="mt-2.5 text-center text-[11px] font-medium capitalize leading-tight text-[#222222]">
                          {v.name}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {s.features.length > 0 && (
                  <div className="mt-6 grid grid-cols-4 gap-2">
                    {s.features.map((f) => (
                      <div
                        key={f.label}
                        className="flex flex-col items-center text-center"
                      >
                        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F68B1F]/40 bg-[#FEF0DC]">
                          <f.icon
                            className="h-4 w-4 text-[#F68B1F]"
                            strokeWidth={1.8}
                          />
                        </span>
                        <span className="mt-2 text-[10px] leading-tight text-[#00000099]">
                          {f.label}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Right — one space image */}
              <div data-reveal style={{ "--d": "200ms" }}>
                <p className="mb-4 text-[11px] font-semibold uppercase tracking-widest text-[#222222]">
                  See It in Your Space
                </p>
                <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-[#F7F5F1]">
                  {s.spaceImage ? (
                    <Image
                      src={s.spaceImage}
                      alt={`${s.tab} in your space`}
                      fill
                      unoptimized
                      sizes="(min-width:1024px) 35vw, 100vw"
                      className="object-cover"
                    />
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}
      {selectedDesign && (
        <DecorModal
          item={selectedDesign}
          items={allDesigns.filter(
            (d) => d.designId === selectedDesign.designId,
          )}
          onSelect={setSelectedDesign}
          onClose={() => setSelectedDesign(null)}
        />
      )}
    </div>
  );
};

export default SeriesCollections;
