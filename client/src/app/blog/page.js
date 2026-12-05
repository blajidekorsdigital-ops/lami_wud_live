import React from "react";
import Banner from "../HomePage/Components/Banner";
import { cloudinary } from "@/assets/Cloudinary";
import Newsletter from "./components/Newsletter";
import ReadyToOrder from "./components/ReadyToOrder";
import FeaturedArticle from "./components/FeaturedArticle";
import ArticlesGrid from "./components/ArticlesGrid";
import DownloadableGuides from "./components/DownloadableGuides";
// import ArticleTopics from "./components/ArticleTopics";
// import KnowYourMaterial from "./components/KnowYourMaterial";
// import FactoryFloor from "./components/FactoryFloor";
// import PopularArticles from "./components/PopularArticles";
const HeroBg = cloudinary.blogPage.hero;

const page = () => {
  return (
    <div>
      <Banner
        bgImage={HeroBg}
        tag="GUIDES · APPLICATIONS · INSPIRATION · MANUFACTURING"
        title={"Knowledge\n*Centre*"}
        description="Learn everything about plywood, pre-laminated boards, interior applications, product selection, manufacturing quality, and design inspiration from Lamiwud."
        primaryButton={{ label: "Explore Products", href: "/products" }}
        secondaryButton={{
          label: "Download Catalogue",
          href: "/catalogue",
        }}
      />
      <FeaturedArticle />
      <ArticlesGrid />
      {/* <ArticleTopics />
      <KnowYourMaterial />
      <FactoryFloor /> */}
      <DownloadableGuides />
      {/* <PopularArticles /> */}
      <ReadyToOrder />
      <Newsletter />
    </div>
  );
};

export default page;
