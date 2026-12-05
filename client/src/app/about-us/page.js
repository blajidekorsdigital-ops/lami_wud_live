import React from "react";
import Banner from "../HomePage/Components/Banner";
// import HeroBg from "@/assets/AboutImages/Banner.webp";
import TrustStrip from "../HomePage/Components/TrustStrip";
import OurStory from "./components/OurStory";
import MissionValues from "./components/MissionValues";
import OurFacility from "./components/OurFacility";
import ProcessSteps from "./components/ProcessSteps";
import ServingTamilNadu from "./components/ServingTamilNadu";
import Leadership from "./components/Leadership";
import QualityCommitment from "./components/QualityCommitment";
import GrowingWithTN from "./components/GrowingWithTN";
import CtaSection from "./components/CtaSection";
import { cloudinary } from "@/assets/Cloudinary";
const HeroBg = cloudinary.about.hero;

const stats = [
  { value: "100%", label: "Wood Base Prelam" },
  { value: "3", label: "Board Solutions" },
  { value: "75+", label: "Decor Designs" },
  { value: "Multiple", label: "Furniture Applications" },
];

const page = () => {
  return (
    <div>
      <Banner
        bgImage={HeroBg}
        tag="ABOUT LAMIWUD | 100% WOOD BASE PRELAM"
        title={"Building Better\nFurniture With\n*Better Boards*"}
        description="LAMIWUD brings together 100% Woodbase Prelam Boards, premium finishes, and reliable performance to create smarter solutions for modern furniture and interiors."
        primaryButton={{ label: "Explore Materials", href: "/products" }}
        secondaryButton={{ label: "Download Catalogue", href: "/catalogue" }}
      />
      <TrustStrip variant="stats" items={stats} />
      <OurStory />
      <MissionValues />
      <OurFacility />
      <ProcessSteps />
      <ServingTamilNadu />
      <Leadership />
      <QualityCommitment />
      <GrowingWithTN />
      <CtaSection
        title="Ready to Build"
        highlight="Better?"
        text="Explore our range of 100% Woodbase Prelam Boards and find the right solution for your next furniture or interior project."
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

export default page;
