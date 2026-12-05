const SummaryApi = {
  // ===================== ENQUIRY PAGE ROUTES =====================

  createEnquiry: {
    url: "/api/lami-wuds/enquiries/create",
    method: "post",
  },

  // ===================== GALLERY PAGE ROUTES =====================

  getAllGalleries: {
    url: "/api/lami-wuds/gallery/view-all",
    method: "get",
  },

  // ===================== DESIGN / DECORS ROUTES =====================
  getAllDesigns: {
    url: "/api/lami-wuds/designs/view-all",
    method: "get",
  },

  // ===================== BLOG PAGE ROUTES =====================
  getAllBlogs: {
    url: "/api/lami-wuds/blogs/view-all",
    method: "get",
  },
  getBlogById: {
    url: "/api/lami-wuds/blogs/view-one",
    method: "get",
  },

  // ===================== BLOG PAGE ROUTES =====================

  getAllProducts: {
    url: "/api/lami-wuds/products/view-all",
    method: "GET",
  },

  getProductBySlug: {
    url: "/api/lami-wuds/products/view-slug",
    method: "GET",
  },
};

export default SummaryApi;
