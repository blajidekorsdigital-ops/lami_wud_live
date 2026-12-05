const API = "/api/lami-wuds";

const SummaryApi = {
  /* ---------- AUTH ---------- */
  login: { url: `${API}/auth/login`, method: "post" },
  getProfile: { url: `${API}/auth/profile`, method: "get" },
  forgotPassword: { url: `${API}/auth/forgot-password`, method: "post" },
  verifyOtp: { url: `${API}/auth/verify-otp`, method: "post" },
  resetPassword: { url: `${API}/auth/reset-password`, method: "post" },

  /* ---------- ENQUIRY ---------- */
  getInquiries: { url: `${API}/enquiries/view-all`, method: "get" },
  getInquiryById: { url: `${API}/enquiries/view-one/:id`, method: "get" },
  updateInquiry: { url: `${API}/enquiries/update/:id`, method: "put" },
  updateInquiryStatus: { url: `${API}/enquiries/status/:id`, method: "patch" },
  deleteInquiry: { url: `${API}/enquiries/delete/:id`, method: "delete" },
  addInquiryNote: { url: `${API}/enquiries/notes/:id`, method: "post" },
  deleteInquiryNote: { url: `${API}/enquiries/notes/:id/:noteId`, method: "delete" },

  /* ---------- NOTIFICATIONS ---------- */
  getNotifications: { url: `${API}/notifications`, method: "get" },
  markNotificationRead: { url: `${API}/notifications/read/:id`, method: "patch" },
  markAllNotificationsRead: { url: `${API}/notifications/read-all`, method: "patch" },
  clearNotifications: { url: `${API}/notifications/clear`, method: "delete" },

  /* ---------- BLOG ---------- */
  getBlogs: { url: `${API}/blogs/view-all`, method: "get" },
  getBlogsById: { url: `${API}/blogs/view-one/:id`, method: "get" },
  getBlogsBySlug: { url: `${API}/blogs/view-slug/:slug`, method: "get" },
  createBlog: { url: `${API}/blogs/create`, method: "post" },
  updateBlog: { url: `${API}/blogs/update/:id`, method: "put" },
  deleteBlog: { url: `${API}/blogs/delete/:id`, method: "delete" },

  /* ---------- GALLERY ---------- */
  getGallery: { url: `${API}/gallery/view-all`, method: "get" },
  getGalleryById: { url: `${API}/gallery/view-one/:id`, method: "get" },
  createGallery: { url: `${API}/gallery/create`, method: "post" },
  updateGallery: { url: `${API}/gallery/update/:id`, method: "put" },
  updateGalleryStatus: { url: `${API}/gallery/status/:id`, method: "patch" },
  deleteGallery: { url: `${API}/gallery/delete/:id`, method: "delete" },

  /* ---------- COLLECTIONS / SERIES ---------- */
  getCollections: { url: `${API}/collection/view-all`, method: "get" },
  getCollectionById: { url: `${API}/collection/view-one/:id`, method: "get" },
  createCollection: { url: `${API}/collection/create`, method: "post" },
  updateCollection: { url: `${API}/collection/update/:id`, method: "put" },
  deleteCollection: { url: `${API}/collection/delete/:id`, method: "delete" },

  /* ---------- DECOR DESIGNS ---------- */
  getDecorDesigns: { url: `${API}/designs/view-all`, method: "get" },
  getDecorDesignById: { url: `${API}/designs/view-one/:id`, method: "get" },
  createDecor: { url: `${API}/designs/create`, method: "post" },
  updateDecor: { url: `${API}/designs/update/:id`, method: "put" },
  updateDecorStatus: { url: `${API}/designs/status/:id`, method: "patch" },
  deleteDecor: { url: `${API}/designs/delete/:id`, method: "delete" },

  /* ---------- CATEGORIES ---------- */
  getCategories: { url: `${API}/categories/view-all`, method: "get" },
  getCategoryDropdown: { url: `${API}/categories/dropdown`, method: "get" },
  getCategoryById: { url: `${API}/categories/view-one/:id`, method: "get" },
  createCategory: { url: `${API}/categories/create`, method: "post" },
  updateCategory: { url: `${API}/categories/update/:id`, method: "put" },
  updateCategoryStatus: { url: `${API}/categories/status/:id`, method: "patch" },
  deleteCategory: { url: `${API}/categories/delete/:id`, method: "delete" },

  /* ---------- PRODUCTS ---------- */
  getProducts: { url: `${API}/products/view-all`, method: "get" },
  getProductById: { url: `${API}/products/view-one/:id`, method: "get" },
  getProductBySlug: { url: `${API}/products/view-slug/:slug`, method: "get" },
  createProduct: { url: `${API}/products/create`, method: "post" },
  updateProduct: { url: `${API}/products/update/:id`, method: "put" },
  updateProductStatus: { url: `${API}/products/status/:id`, method: "patch" },
  deleteProduct: { url: `${API}/products/delete/:id`, method: "delete" },
};

export const buildUrl = (endpoint, params = {}) => ({
  ...endpoint,
  url: Object.entries(params).reduce(
    (u, [k, v]) => u.replace(`:${k}`, encodeURIComponent(v)),
    endpoint.url
  ),
});

export default SummaryApi;