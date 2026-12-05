import api from "@/lib/apiClient";
import SummaryApi, { buildUrl } from "@/constants/SummaryApi";

const normalize = (c) => ({
  id: c._id,
  name: c.name,
  slug: c.slug,
  description: c.description || "",
  image: c.image?.url || "",
  imageFilename: c.image?.originalFilename || "Category image",
  features: c.features || [],
  bestFor: c.bestFor || [],
  thicknessOptions: c.thicknessOptions || [],
  availableSizes: c.availableSizes || [],
  core: {
    name: c.core?.name || "",
    color: c.core?.color || "#C8A97E",
  },
  colors: (c.colors || []).map((col) => ({
    name: col.name || "",
    hex: col.hex,
  })),
  status: c.status,
  createdAt: c.createdAt,
});

export const getCategories = async ({
  page = 1,
  limit = 12,
  search = "",
  status = "all",
} = {}) => {
  const params = { page, limit };
  if (search.trim()) params.search = search.trim();
  if (status !== "all") params.status = status;

  const { url, method } = SummaryApi.getCategories;
  const res = await api({ url, method, params });

  const { summary, categories, pagination } = res.data.data;

  return {
    data: categories.map(normalize),
    total: pagination.total,
    stats: {
      total: summary.total,
      published: summary.published,
      drafts: summary.drafts,
    },
  };
};

// Lightweight dropdown API for Blog, Gallery & Product forms
export const getCategoryDropdown = async (includeDraft = false) => {
  const { url, method } = SummaryApi.getCategoryDropdown;
  const params = includeDraft ? { includeDraft: "true" } : {};
  const res = await api({ url, method, params });

  return (res.data.data || []).map((c) => ({
    id: c._id,
    name: c.name,
    slug: c.slug,
    description: c.description || "",
    image: c.image?.url || "",
    features: c.features || [],
    bestFor: c.bestFor || [],
    thicknessOptions: c.thicknessOptions || [],
    availableSizes: c.availableSizes || [],
    core: c.core || { name: "", color: "#C8A97E" },
    colors: c.colors || [],
    status: c.status,
  }));
};

const buildCategoryForm = (payload) => {
  const fd = new FormData();
  fd.append("name", payload.name);
  fd.append("description", payload.description || "");
  fd.append("features", JSON.stringify(payload.features || []));
  fd.append("bestFor", JSON.stringify(payload.bestFor || []));
  fd.append("thicknessOptions", JSON.stringify(payload.thicknessOptions || []));
  fd.append("availableSizes", JSON.stringify(payload.availableSizes || []));
  fd.append("core", JSON.stringify(payload.core || { name: "", color: "#C8A97E" }));
  fd.append("colors", JSON.stringify(payload.colors || []));
  fd.append("status", payload.status || "Draft");

  if (payload.file) {
    fd.append("image", payload.file);
  } else if (payload.removeImage) {
    fd.append("removeImage", "true");
  }

  return fd;
};

export const createCategory = async (payload) => {
  const { url, method } = SummaryApi.createCategory;
  const res = await api({
    url,
    method,
    data: buildCategoryForm(payload),
    headers: { "Content-Type": "multipart/form-data" },
  });
  return normalize(res.data.data);
};

export const updateCategory = async (id, payload) => {
  const { url, method } = buildUrl(SummaryApi.updateCategory, { id });
  const res = await api({
    url,
    method,
    data: buildCategoryForm(payload),
    headers: { "Content-Type": "multipart/form-data" },
  });
  return normalize(res.data.data);
};

export const updateCategoryStatus = async (id, status) => {
  const { url, method } = buildUrl(SummaryApi.updateCategoryStatus, { id });
  const res = await api({ url, method, data: { status } });
  return normalize(res.data.data);
};

export const deleteCategory = async (id) => {
  const { url, method } = buildUrl(SummaryApi.deleteCategory, { id });
  const res = await api({ url, method });
  return res.data;
};