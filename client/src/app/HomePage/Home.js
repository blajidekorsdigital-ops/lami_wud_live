"use client"
import { useEffect, useState } from "react";
import About from "./Components/About";
import Banner from "./Components/Banner";
import HeroBg from "@/assets/HomeImages/Banner.webp";
import ProductRanges from "./Components/ProductRanges";
import WhyChooseUs from "./Components/WhyChooseUs";
import ApplicationsGrid from "./Components/ApplicationsGrid";
import TrustStrip from "./Components/TrustStrip";
import Manufacturing from "./Components/Manufacturing";
import UpcomingProducts from "./Components/UpcomingProducts";
import Catalogue from "./Components/Catalogue";
import Testimonials from "./Components/Testimonials";
import Contact from "./Components/Contact";
import api from "@/common/apiClient";
import SummaryApi from "@/common/SummaryApi";

const items = [
  { label: "Ready-to-Install" },
  { label: "Premium decor finishes" },
  { label: "Superior Quality" },
  { label: "Termite & Borer Resistant" },
  { label: "Thickness Options" },
  { label: "2–3 Day Processing" },
];

export default function Home() {
  const [productsData, setProductsData] = useState([]);

  useEffect(() => {
    let active = true;

    const fetchProducts = async () => {
      try {
        const res = await api({
          ...SummaryApi.getAllProducts,
          params: { status: "Published", catalogueVisibility: true, paginate: false },
        });
        if (active && res.data?.success) {
          setProductsData(res.data.data?.products || []);
        }
      } catch (err) {
        if (active) console.error("Failed to fetch products:", err);
      }
    };

    fetchProducts();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div>
      <Banner
        bgImage={HeroBg}
        tag="100% WOOD BASE PRELAM BOARDS"
        title={"Premium Prelam\n*Boards Crafted* for\nModern Interiors"}
        description="Crafted with precision to deliver lasting durability, refined finishes, and dependable performance for homes, offices, and commercial spaces."
        primaryButton={{ label: "Explore Materials", href: "/products" }}
        secondaryButton={{ label: "Download Catalogue", href: "/catalogue" }}
      />
      <TrustStrip variant="trust" items={items} />
      <About />
      <ProductRanges rawProducts={productsData} />
      <WhyChooseUs />
      <ApplicationsGrid />
      <Manufacturing />
      <UpcomingProducts />
      <Catalogue
        year={2025}
        heading="Download Our Complete"
        highlight="Product Catalogue"
        description="Browse our latest collection of 100% Wood Base Prelam Boards, featuring premium decor designs, board specifications, available thicknesses, and application ideas."
        primaryText="Download Catalogue"
        primaryHref="/catalogue"
        secondaryText="Request Samples"
        secondaryHref="/contact-us"
      />
      <Testimonials />
      <Contact
        heading={
          <>
            Let&apos;s Build
            <span className="block text-[#F68B1F]">
              Beautiful Spaces Together
            </span>
          </>
        }
        description="Whether you're a furniture manufacturer, architect, interior designer, dealer, or homeowner, our team is here to help you choose the right board for your next project."
      />
    </div>
  );
}
