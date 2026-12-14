// src/app/products/[slug]/page.js
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import ArticlesSection from "@/app/applications/components/ArticlesSection";
import { cloudinary } from "@/assets/Cloudinary";
import Banner from "@/app/HomePage/Components/Banner";
import TrustStrip from "@/app/HomePage/Components/TrustStrip";
import BoardDetailView from "../components/BoardDetailView";
import CtaSection from "@/app/about-us/components/CtaSection";
import SummaryApi from "@/common/SummaryApi";
import api from "@/common/apiClient";

const HeroBg = cloudinary.productPage.hero;

const features = [
  {
    icon: "Palette",
    title: "100%",
    description: "Wood Base Prelam",
  },
  {
    icon: "Package",
    title: "3",
    description: "Board Categories",
  },
  {
    icon: "Ruler",
    title: "75+",
    description: "Decor Designs",
  },
  {
    icon: "Drama",
    title: "Multiple",
    description: "Thickness Options",
  },
  {
    icon: "Sparkles",
    title: "Premium",
    description: "Finishes & Textures",
  },
  {
    icon: "Zap",
    title: "Ready-to-Install",
    description: "Prelam Surfaces",
  },
];

export default function Page() {
  const params = useParams();
  const router = useRouter();
  const slug = params?.slug;

  const [board, setBoard] = useState(null);
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;

    let cancelled = false;

    async function fetchPageData() {
      try {
        const [productRes, blogRes] = await Promise.all([
          api({
            url: `${SummaryApi.getProductBySlug.url}/${slug}`,
            method: SummaryApi.getProductBySlug.method,
          }).catch(() => null),
          api({
            ...SummaryApi.getAllBlogs,
            params: { status: "published" },
          }).catch(() => null),
        ]);

        if (cancelled) return;

        if (productRes?.data?.success && productRes?.data?.data) {
          const p = productRes.data.data;

          setBoard({
            title: p.productName || "",
            tag: p.heroTag || "PRODUCT OVERVIEW",
            heroDesc: p.category?.description || "",
            heroImage: p.category?.image?.url || "",
            heroPills: p.category?.features || [],

            whatIsTitle: p.whatIsSection?.title || "",
            whatIsParagraphs: p.whatIsSection?.paragraphs || [],
            whatIsCards: p.whatIsSection?.cards || [],

            whereUsedTag: p.whereUsedSection?.tag || "APPLICATIONS",
            whereUsedTitle: p.whereUsedSection?.title || "",
            whereUsedDesc: p.whereUsedSection?.description || "",
            applicationsList: p.whereUsedSection?.applicationsList || [],
            applicationImages: (p.whereUsedSection?.applicationImages || []).map(
              (app) => ({
                img: app.image?.url || "",
                label: app.label || "",
              }),
            ),

            thicknesses: p.specsSection?.thicknesses || [],
            defaultThickness: p.specsSection?.defaultThickness || "",
            sizes: p.specsSection?.sizes || [],
            defaultSize: p.specsSection?.defaultSize || "",
            thicknessImage: p.specsSection?.image?.url || "",

            decorTag: p.decorSection?.tag || "SURFACES & FINISHES",
            decorTitle: p.decorSection?.title || "",
            decorDesc: p.decorSection?.description || "",
            decorItems: (p.decorSection?.items || []).map((item) => ({
              img: item.image?.url || "",
              title: item.title || "",
              subtitle: item.subtitle || "",
            })),
          });
        } else {
          setBoard(null);
        }

        if (blogRes?.data?.success) {
          setArticles(
            (blogRes.data.data || [])
              .filter((b) => b.status === "published")
              .slice(0, 4),
          );
        }
      } catch (err) {
        if (!cancelled) {
          console.error("Failed to fetch product detail page data:", err);
          setBoard(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchPageData();

    return () => {
      cancelled = true;
    };
  }, [slug]);

  useEffect(() => {
    if (!loading && !board) {
      router.replace("/404");
    }
  }, [loading, board, router]);

  if (loading) return null;
  if (!board) return null;

  return (
    <main>
      {/* Top sections - same as /products */}
      <Banner
        bgImage={HeroBg}
        tag="100% Woodbase Prelam Boards"
        title={"Designed for\n*Every Space*"}
        description="Explore LAMIWUD's range of MDF, Particle Board, and HMR Boards, available in premium decor finishes for modern furniture and interior applications."
        primaryButton={{ label: "Download Catalogue", href: "/catalogue" }}
        secondaryButton={{
          label: "Get Product Consultation",
          href: "/contact-us",
        }}
      />
      <TrustStrip variant="features" items={features} />

      <BoardDetailView board={board} />

      {/* Bottom sections - same as /products */}
      <ArticlesSection
        title="Learn Before"
        highlight="You Buy"
        articles={articles}
        limit={4}
        buttonHref="/blog"
        bg="bg-[#F8F6F2]"
      />
      <CtaSection
        title="Build Better Spaces with"
        bg="bg-[#FFFFFF]"
        highlight="LAMIWUD"
        text="Whatever you're building - a kitchen, wardrobe, office workstation or school furniture - start with the right board."
        buttons={[
          { label: "Explore Products", href: "/products", variant: "primary" },
          {
            label: "Download Catalogue",
            href: "/catalogue",
            variant: "outline",
          },
          { label: "Contact Us", href: "/contact-us", variant: "dark" },
        ]}
      />
    </main>
  );
}
