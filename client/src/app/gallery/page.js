import React from "react";
import Banner from "../HomePage/Components/Banner";
import { cloudinary } from "@/assets/Cloudinary";
import Contact from "../HomePage/Components/Contact";
import CtaSection from "../about-us/components/CtaSection";
import Catalogue from "../HomePage/Components/Catalogue";
import CraftStory from "./compoents/CraftStory";
import GalleryGrid from "./compoents/GalleryGrid";
import WoodFinishes from "./compoents/WoodFinishes";
import BeforeAfter from "./compoents/BeforeAfter";
import RealProjects from "./compoents/RealProjects";
const HeroBg = cloudinary.galleryPage.hero;

const page = () => {
  return (
    <div>
      <Banner
        bgImage={HeroBg}
        tag="RESIDENTIAL•COMMERCIAL•HOSPITALITY•MANUFACTURING"
        title={"Explore the Craftsmanship\n*Behind Every Space.*"}
        description="Browse our collection of premium LAMIWUD wood-based prelam boards, finished interiors, product designs, and real-world applications."
        primaryButton={{ label: "Explore Products", href: "/products" }}
        secondaryButton={{ label: "Download Catalogue", href: "/catalogue" }}
      />
      <CraftStory />
      <GalleryGrid />
      <WoodFinishes />
      <BeforeAfter />
      <RealProjects />
      <Catalogue
        year={2025}
        eyebrow="Product Catalogue 2025"
        heading="Download Our Complete"
        highlight="Product Collection"
        description="Explore 100+ LAMIWUD designs with product specifications, application guides, thickness options, colours, finishes, and other product details."
        primaryText="Download Catalogue"
        primaryHref="/catalogue"
        secondaryText="Request Samples"
        secondaryHref="/contact-us"
        sectionBg="#FFFFFF"
      />
      <Contact
        heading={
          <>
            Start Your
            <span className="block text-[#F68B1F]">Project Today</span>
          </>
        }
        description="Whether you're an architect, interior designer, builder, or homeowner, our team can help you select the right LAMIWUD board for your project."
      />
      <CtaSection
        title="Ready to Work with"
        bg="bg-[#FFFFFF]"
        highlight="LAMIWUD?"
        text="Explore our products, discover design possibilities, or speak with our team about your next project."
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
