import React from "react";
import Banner from "../HomePage/Components/Banner";
import { cloudinary } from "@/assets/Cloudinary";
import ContactInfo from "./components/ContactInfo";
import EnquiryForm from "./components/EnquiryForm";
import WhyContact from "./components/WhyContact";
import ServiceCoverage from "./components/ServiceCoverage";
import Catalogue from "../HomePage/Components/Catalogue";
import FAQ from "./components/FAQ";
const HeroBg = cloudinary.contactPage.hero;

const page = () => {
  return (
    <div>
      <Banner
        bgImage={HeroBg}
        tag="CHENNAI · TAMIL NADU · 2–3 DAY PROCESSING"
        title={"Let’s Build\nSomething *Exceptional Together.*"}
        description="Whether you’re planning a residential, commercial, or architectural project, LAMIWUD is here to help you choose the right plywood solutions for your requirements."
        primaryButton={{ label: "Explore Projects", href: "/gallery" }}
        secondaryButton={{ label: "Download Catalogue", href: "/catalogue" }}
      />
      <ContactInfo />
      <EnquiryForm />
      <WhyContact />
      <ServiceCoverage />
      <Catalogue
        year={2025}
        eyebrow="Product Catalogue 2025"
        heading="Download Our Complete"
        highlight="Product Collection"
        description="Explore the LAMIWUD catalogue featuring 100+ designs, product specifications, application guides, thickness options, colour choices, and more."
        primaryText="Download Catalogue"
        primaryHref="/catalogue"
        secondaryText="Request Samples"
        secondaryHref="/contact-us"
        sectionBg="#FFFFFF"
      />
      <FAQ />
    </div>
  );
};

export default page;
