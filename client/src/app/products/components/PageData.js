"use client";

import React, { useEffect, useState } from "react";
import api from "@/common/apiClient";
import SummaryApi from "@/common/SummaryApi";
import BoardShowcase from "./BoardShowcase";
import ArticlesSection from "../../applications/components/ArticlesSection";

export default function PageData() {
  const [articles, setArticles] = useState([]);
  const [productsData, setProductsData] = useState([]);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const [blogRes, productRes] = await Promise.all([
          api({
            ...SummaryApi.getAllBlogs,
            params: { status: "published" },
          }),
          api({
            ...SummaryApi.getAllProducts,
            params: {
              status: "Published",
              catalogueVisibility: true,
              paginate: false,
            },
          }),
        ]);

        if (blogRes.data?.success) {
          setArticles(
            (blogRes.data.data || [])
              .filter((b) => b.status === "published")
              .slice(0, 4),
          );
        }

        if (productRes.data?.success) {
          setProductsData(productRes.data.data?.products || []);
        }
      } catch (err) {
        console.error("Failed to fetch home page data:", err);
      }
    };

    fetchHomeData();
  }, []);

  return (
    <>
      <BoardShowcase rawBoards={productsData} />

      <ArticlesSection
        title="Learn Before"
        highlight="You Buy"
        articles={articles}
        limit={4}
        buttonHref="/blog"
        bg="bg-[#F8F6F2]"
      />
    </>
  );
}