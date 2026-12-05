import api from "@/lib/apiClient";
import SummaryApi, { buildUrl } from "@/constants/SummaryApi";

// Backend envelope: { success, message, data }

// backend gallery -> frontend shape
const normalize = (g) => {
  const rawCats = g.categories || [];
const categoryIds = rawCats
    .map((c) => (typeof c === "object" ? c?._id : c))
    .filter((id) => typeof id === "string" && /^[a-f\d]{24}$/i.test(id));
  const categories = rawCats
    .map((c) => (typeof c === "object" ? c?.name : c))
    .filter((v) => v && !/^[a-f\d]{24}$/i.test(v));

  return {
    id: g._id,
    title: g.imageTitle,
    categoryIds,
    categories,
    images: (g.images || []).map((img) => img.url),
    imageItems: (g.images || []).map((img) => ({ id: img._id, url: img.url })),
    image: g.images?.[0]?.url || "",
    active: g.status === "Active",
    status: g.status, // "Active" | "Inactive"
    date: g.createdAt,
  };
};

// -> { data, total, stats: { total, active, categories, recent }, categoryList }
export const getGallery = async ({
  page = 1,
  limit = 8,
  search = "",
  status = "all",
  category = "all",
} = {}) => {
  const params = { page, limit };
  if (search.trim()) params.search = search.trim();
  if (status !== "all") params.status = status;
  if (category !== "all") params.category = category;

  const { url, method } = SummaryApi.getGallery;
  const res = await api({ url, method, params });

  const { summary, galleries, pagination, categoryList } = res.data.data;

  return {
    data: galleries.map(normalize),
    total: pagination.total,
    stats: {
      total: summary.totalImages,
      active: summary.activeImages,
      categories: summary.categories,
      recent: summary.recentlyAdded,
    },
    categoryList: (categoryList || []).map((c) => ({
      id: c._id || c,
      name: c.name || c,
    })),
  };
};

// payload: { title, categories[] (Category IDs), status, files[] }
export const createGallery = async (payload) => {
  const fd = new FormData();
  fd.append("imageTitle", payload.title);
  fd.append("categories", JSON.stringify(payload.categories));
  fd.append("status", payload.status);
  (payload.files || []).forEach((f) => fd.append("images", f));

  const { url, method } = SummaryApi.createGallery;
  const res = await api({
    url,
    method,
    data: fd,
    headers: { "Content-Type": "multipart/form-data" },
  });
  return normalize(res.data.data);
};

export const updateGallery = async (id, payload) => {
  const fd = new FormData();
  fd.append("imageTitle", payload.title);
  fd.append("categories", JSON.stringify(payload.categories));
  fd.append("status", payload.status);
  (payload.files || []).forEach((f) => fd.append("images", f));
  if (payload.removeImageIds?.length) {
    fd.append("removeImageIds", JSON.stringify(payload.removeImageIds));
  }

  const { url, method } = buildUrl(SummaryApi.updateGallery, { id });
  const res = await api({
    url,
    method,
    data: fd,
    headers: { "Content-Type": "multipart/form-data" },
  });
  return normalize(res.data.data);
};

export const deleteGallery = async (id) => {
  const { url, method } = buildUrl(SummaryApi.deleteGallery, { id });
  const res = await api({ url, method });
  return res.data;
};