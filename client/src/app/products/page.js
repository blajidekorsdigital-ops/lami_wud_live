// import React from "react";
// import Banner from "../HomePage/Components/Banner";
// import { cloudinary } from "@/assets/Cloudinary";
// import TrustStrip from "../HomePage/Components/TrustStrip";
// import ArticlesSection from "../applications/components/ArticlesSection";
// import CtaSection from "../about-us/components/CtaSection";
// import BoardShowcase from "./components/BoardShowcase";
// import api from "@/common/apiClient";
// import SummaryApi from "@/common/SummaryApi";
// const HeroBg = cloudinary.productPage.hero;

// export const dynamic = "force-dynamic";

// const features = [
//   {
//     icon: "Palette",
//     title: "100%",
//     description: "Wood Base Prelam",
//   },
//   {
//     icon: "Package",
//     title: "3",
//     description: "Board Categories",
//   },
//   {
//     icon: "Ruler",
//     title: "75+",
//     description: "Decor Designs",
//   },
//   {
//     icon: "Drama",
//     title: "Multiple",
//     description: "Thickness Options",
//   },
//   {
//     icon: "Sparkles",
//     title: "Premium",
//     description: "Finishes & Textures",
//   },
//   {
//     icon: "Zap",
//     title: "Ready-to-Install",
//     description: "Prelam Surfaces",
//   },
// ];

// export default async function page() {
//   let articles = [];
//   let productsData = [];

//   try {
//     const [blogRes, productRes] = await Promise.all([
//       api({
//         ...SummaryApi.getAllBlogs,
//         params: { status: "published" },
//       }),
//       api({
//         ...SummaryApi.getAllProducts,
//         params: {
//           status: "Published",
//           catalogueVisibility: true,
//           paginate: false,
//         },
//       }),
//     ]);

//     if (blogRes.data?.success) {
//       articles = (blogRes.data.data || [])
//         .filter((b) => b.status === "published")
//         .slice(0, 4);
//     }

//     if (productRes.data?.success) {
//       productsData = productRes.data.data?.products || [];
//     }
//   } catch (err) {
//     console.error("Failed to fetch home page data:", err);
//   }

//   return (
//     <div>
//       <Banner
//         bgImage={HeroBg}
//         tag="100% Woodbase Prelam Boards"
//         title={"Designed for\n*Every Space*"}
//         description="Explore LAMIWUD's range of MDF, Particle Board, and HMR Boards, available in premium decor finishes for modern furniture and interior applications."
//         primaryButton={{ label: "Download Catalogue", href: "/catalogue" }}
//         secondaryButton={{
//           label: "Get Product Consultation",
//           href: "/contact-us",
//         }}
//       />
//       <TrustStrip variant="features" items={features} />

//       <BoardShowcase rawBoards={productsData} />

//       <ArticlesSection
//         title="Learn Before"
//         highlight="You Buy"
//         articles={articles}
//         limit={4}
//         buttonHref="/blog"
//         bg="bg-[#F8F6F2]"
//       />
//       <CtaSection
//         title="Build Better Spaces with"
//         bg="bg-[#FFFFFF]"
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
// }







import React from "react";
import Banner from "../HomePage/Components/Banner";
import { cloudinary } from "@/assets/Cloudinary";
import TrustStrip from "../HomePage/Components/TrustStrip";
// import ArticlesSection from "../applications/components/ArticlesSection";
import CtaSection from "../about-us/components/CtaSection";
// import BoardShowcase from "./components/BoardShowcase";
import PageData from "./components/PageData";

const HeroBg = cloudinary.productPage.hero;

export const dynamic = "force-dynamic";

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
  return (
    <div>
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

      <PageData />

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
    </div>
  );
}