// "use client";
// import React from "react";
// import Banner from "../HomePage/Components/Banner";
// import { cloudinary } from "@/assets/Cloudinary";
// import MaterialGuide from "./components/MaterialGuide";
// import ModernHome from "./components/ModernHome";
// import BuiltForBusiness from "./components/BuiltForBusiness";
// import Hospitality from "./components/Hospitality";
// import LearningSpaces from "./components/LearningSpaces";
// import Healthcare from "./components/Healthcare";
// import ForProfessionals from "./components/ForProfessionals";
// import ProductBenefits from "./components/ProductBenefits";
// import BoardFinder from "./components/BoardFinder";
// import CtaSection from "../about-us/components/CtaSection";
// import ArticlesSection from "./components/ArticlesSection";
// const HeroBg = cloudinary.applications.hero;

// export const dummyArticles = [
//   {
//     id: 1,
//     slug: "how-to-choose-the-right-plywood",
//     title: "How to Choose the Right Plywood",
//     excerpt:
//       "A definitive guide to selecting the right grade, thickness, and finish for your specific application.",
//     category: "Buying Guide",
//     readTime: 5,
//     image: HeroBg,
//   },
//   {
//     id: 2,
//     slug: "which-thickness-should-you-select",
//     title: "Which Thickness Should You Select?",
//     excerpt:
//       "Understand the structural and aesthetic logic behind thickness choices for different projects.",
//     category: "Specifications",
//     readTime: 4,
//     image: HeroBg,
//   },
//   {
//     id: 3,
//     slug: "best-plywood-for-kitchens",
//     title: "Best Plywood for Kitchens",
//     excerpt:
//       "Moisture resistance, durability, and finish options for modular kitchen applications.",
//     category: "Applications",
//     readTime: 6,
//     image: HeroBg,
//   },
//   {
//     id: 4,
//     slug: "commercial-interior-design-guide",
//     title: "Commercial Interior Design Guide",
//     excerpt:
//       "How to spec plywood for offices, retail spaces, and hospitality fit-outs at scale.",
//     category: "Commercial",
//     readTime: 5,
//     image: HeroBg,
//   },
// ];

// const page = () => {
//   return (
//     <div>
//       <Banner
//         bgImage={HeroBg}
//         tag="100% Woodbase Prelam | MDF | Particle Board | HMR"
//         title={"Built for *Every Space.*Designed for\n*Every Need.*"}
//         description="From modular kitchens and wardrobes to office and school furniture, LAMIWUD 100% Woodbase Prelam Boards bring dependable performance and premium finishes to every application."
//         primaryButton={{ label: "Explore Products", href: "/products" }}
//         secondaryButton={{ label: "Download Catalogue", href: "/catalogue" }}
//       />
//       <MaterialGuide />
//       <ModernHome />
//       <BuiltForBusiness />
//       <Hospitality />
//       <LearningSpaces />
//       <Healthcare />
//       <ForProfessionals />
//       <BoardFinder />
//       <ProductBenefits />
//       <ArticlesSection
//         title="Make an"
//         highlight="Informed Choice"
//         articles={dummyArticles}
//         // endpoint="/api/articles?limit=4"
//         buttonHref="/blog"
//         bg="bg-white"
//       />
//       <CtaSection
//         title="Build Better Spaces with"
//         // bg="[#e00200]"
//         highlight="LAMIWUD"
//         text="Whatever you're building - a kitchen, wardrobe, office workstation or school furniture - start with the right board."
//         buttons={[
//           { label: "Explore Products", href: "/products", variant: "primary" },
//           {
//             label: "Download Catalogue",
//             href: "/catalogue",
//             variant: "outline",
//           },
//           { label: "Contact Us", href: "/contact-us", variant: "dark" },
//         ]}
//       />
//     </div>
//   );
// };

// export default page;

"use client";
import React, { useEffect, useState } from "react";
import Banner from "../HomePage/Components/Banner";
import { cloudinary } from "@/assets/Cloudinary";
import MaterialGuide from "./components/MaterialGuide";
import ModernHome from "./components/ModernHome";
import BuiltForBusiness from "./components/BuiltForBusiness";
import Hospitality from "./components/Hospitality";
import LearningSpaces from "./components/LearningSpaces";
import Healthcare from "./components/Healthcare";
import ForProfessionals from "./components/ForProfessionals";
import ProductBenefits from "./components/ProductBenefits";
import BoardFinder from "./components/BoardFinder";
import CtaSection from "../about-us/components/CtaSection";
import ArticlesSection from "./components/ArticlesSection";
import api from "@/common/apiClient";
import SummaryApi from "@/common/SummaryApi";

const HeroBg = cloudinary.applications.hero;

const Page = () => {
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
        tag="100% Woodbase Prelam | MDF | Particle Board | HMR"
        title={"Built for *Every Space.*Designed for\n*Every Need.*"}
        description="From modular kitchens and wardrobes to office and school furniture, LAMIWUD 100% Woodbase Prelam Boards bring dependable performance and premium finishes to every application."
        primaryButton={{ label: "Explore Products", href: "/products" }}
        secondaryButton={{ label: "Download Catalogue", href: "/catalogue" }}
      />
      <MaterialGuide />
      <ModernHome />
      <BuiltForBusiness />
      <Hospitality />
      <LearningSpaces />
      <Healthcare />
      <ForProfessionals />
      <BoardFinder />
      <ProductBenefits />
      <ArticlesSection
        title="Make an"
        highlight="Informed Choice"
        articles={articles}
        limit={4}
        buttonHref="/blog"
        bg="bg-white"
      />
      <CtaSection
        title="Build Better Spaces with"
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
    </div>
  );
};

export default Page;
