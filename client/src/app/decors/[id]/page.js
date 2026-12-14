"use client";
import React, { useEffect, useState } from "react";
// import ProductSpecs from "./components/ProductSpecs";
import CollectionDesigns from "./components/CollectionDesigns";
import Banner from "@/app/HomePage/Components/Banner";
import ArticlesSection from "@/app/applications/components/ArticlesSection";
import CtaSection from "@/app/about-us/components/CtaSection";
import { cloudinary } from "@/assets/Cloudinary";
import api from "@/common/apiClient";
import SummaryApi from "@/common/SummaryApi";
import { useParams } from "next/navigation";
const HeroBg = cloudinary.decors.hero;

const Page = () => {
  const { id } = useParams();

  const [articles, setArticles] = useState([]);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const res = await api({
          ...SummaryApi.getAllBlogs,
          params: { status: "published" },
        });

        if (res.data?.success) {
          setArticles(
            (res.data.data || [])
              .filter((b) => b.status === "published")
              .slice(0, 4),
          );
        }
      } catch (err) {
        console.error("Failed to fetch articles:", err);
      }
    };

    fetchArticles();
  }, []);

  return (
    <div>
      <Banner
        bgImage={HeroBg}
        tag="100% WOODBASE PRELAM | MDF & PARTICLE BOARDS"
        title={
          "Premium Decorative *Board Collections.*\nDesigned for\n*Every Space.*"
        }
        description="Explore Lamiwud's exclusive range of prelaminated boards, featuring natural woodgrain patterns, refined textures and contemporary colours. Discover design possibilities that bring character, style and functionality to residential and commercial spaces."
        primaryButton={{ label: "Download Catalogue", href: "/catalogue" }}
        secondaryButton={{
          label: "Get Product Consultation",
          href: "/contact-us",
        }}
      />
      <CollectionDesigns collectionId={id} />
      {/* <ProductSpecs /> */}
      <ArticlesSection
        title="Learn Before"
        highlight="You Buy"
        articles={articles}
        limit={4}
        buttonHref="/blog"
        bg="bg-white"
      />
      <div className="bg-white px-4 sm:px-6 lg:px-10 pb-14">
        <CtaSection
          title="Let's Build Better"
          bg="bg-[#F2ECE4]"
          highlight="Spaces Together"
          text="Every great space begins with the right design and material. Explore Lamiwud's decorative board collections and find the right combination of colours, patterns and finishes for your next project."
          buttons={[
            { label: "Get Quote", href: "/contact-us", variant: "primary" },
            { label: "Contact Us", href: "/contact-us", variant: "dark" },
          ]}
        />
      </div>
    </div>
  );
};

export default Page;
