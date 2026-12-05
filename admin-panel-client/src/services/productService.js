import api from "@/lib/apiClient";
import SummaryApi, { buildUrl } from "@/constants/SummaryApi";

const normalize = (p) => ({
  id: p._id,
  categoryId: p.category?._id || p.category || "",
  categoryName: p.category?.name || "",
  categorySlug: p.category?.slug || "",
  categoryData: p.category && typeof p.category === "object" ? p.category : null,
  productName: p.productName,
  slug: p.slug,
  heroTag: p.heroTag || "",
  whatIsSection: {
    eyebrow: p.whatIsSection?.eyebrow || "",
    title: p.whatIsSection?.title || "",
    paragraphs: p.whatIsSection?.paragraphs || [],
    cards: (p.whatIsSection?.cards || []).map((c) => ({
      id: c._id,
      title: c.title || "",
      desc: c.desc || "",
    })),
  },
  whereUsedSection: {
    tag: p.whereUsedSection?.tag || "",
    title: p.whereUsedSection?.title || "",
    description: p.whereUsedSection?.description || "",
    applicationsList: p.whereUsedSection?.applicationsList || [],
    applicationImages: (p.whereUsedSection?.applicationImages || []).map((item) => ({
      id: item._id,
      label: item.label || "",
      url: item.image?.url || "",
      filename: item.image?.originalFilename || "Image",
    })),
  },
  specsSection: {
    thicknesses: p.specsSection?.thicknesses || [],
    defaultThickness: p.specsSection?.defaultThickness || "",
    sizes: p.specsSection?.sizes || [],
    defaultSize: p.specsSection?.defaultSize || "",
    imageUrl: p.specsSection?.image?.url || "",
    imageFilename: p.specsSection?.image?.originalFilename || "Thickness image",
  },
  decorSection: {
    tag: p.decorSection?.tag || "",
    title: p.decorSection?.title || "",
    description: p.decorSection?.description || "",
    items: (p.decorSection?.items || []).map((item) => ({
      id: item._id,
      title: item.title || "",
      subtitle: item.subtitle || "",
      url: item.image?.url || "",
      filename: item.image?.originalFilename || "Image",
    })),
  },
  status: p.status,
  visible: !!p.catalogueVisibility,
  createdAt: p.createdAt,
});

export const getProducts = async ({
  page = 1,
  limit = 12,
  search = "",
  category = "all",
  status = "all",
} = {}) => {
  const params = { page, limit };
  if (search.trim()) params.search = search.trim();
  if (category !== "all") params.category = category;
  if (status !== "all") params.status = status;

  const { url, method } = SummaryApi.getProducts;
  const res = await api({ url, method, params });

  const { summary, products, pagination } = res.data.data;

  return {
    data: products.map(normalize),
    total: pagination.total,
    stats: {
      total: summary.total,
      published: summary.published,
      drafts: summary.drafts,
      usedCategoryIds: summary.usedCategoryIds || [],
    },
  };

};

const buildProductForm = (payload) => {
  const fd = new FormData();
  fd.append("category", payload.categoryId);
  fd.append("productName", payload.productName);
  fd.append("heroTag", payload.heroTag || "");
  fd.append("status", payload.status || "Draft");
  fd.append("catalogueVisibility", payload.visible ? "true" : "false");

  // Section 1
  fd.append("whatIsSection", JSON.stringify(payload.whatIsSection));

  // Section 2
  fd.append(
    "whereUsedSection",
    JSON.stringify({
      tag: payload.whereUsedSection.tag,
      title: payload.whereUsedSection.title,
      description: payload.whereUsedSection.description,
      applicationsList: payload.whereUsedSection.applicationsList,
    })
  );

  const appItems = payload.whereUsedSection.applicationImages || [];
  fd.append(
    "applicationItemsMeta",
    JSON.stringify(
      appItems.map((item) => ({
        existingId: item.id || null,
        label: item.label,
        hasNewFile: !!item.file,
      }))
    )
  );
  appItems.forEach((item) => {
    if (item.file) fd.append("applicationImages", item.file);
  });

  // Section 3
  fd.append(
    "specsSection",
    JSON.stringify({
      thicknesses: payload.specsSection.thicknesses,
      defaultThickness: payload.specsSection.defaultThickness,
      sizes: payload.specsSection.sizes,
      defaultSize: payload.specsSection.defaultSize,
    })
  );
  if (payload.specsSection.file) {
    fd.append("thicknessImage", payload.specsSection.file);
  } else if (payload.specsSection.removeImage) {
    fd.append("removeThicknessImage", "true");
  }

  // Section 4
  fd.append(
    "decorSection",
    JSON.stringify({
      tag: payload.decorSection.tag,
      title: payload.decorSection.title,
      description: payload.decorSection.description,
    })
  );

  const decorItems = payload.decorSection.items || [];
  fd.append(
    "decorItemsMeta",
    JSON.stringify(
      decorItems.map((item) => ({
        existingId: item.id || null,
        title: item.title,
        subtitle: item.subtitle,
        hasNewFile: !!item.file,
      }))
    )
  );
  decorItems.forEach((item) => {
    if (item.file) fd.append("decorItemImages", item.file);
  });

  return fd;
};

export const createProduct = async (payload) => {
  const { url, method } = SummaryApi.createProduct;
  const res = await api({
    url,
    method,
    data: buildProductForm(payload),
    headers: { "Content-Type": "multipart/form-data" },
  });
  return normalize(res.data.data);
};

export const updateProduct = async (id, payload) => {
  const { url, method } = buildUrl(SummaryApi.updateProduct, { id });
  const res = await api({
    url,
    method,
    data: buildProductForm(payload),
    headers: { "Content-Type": "multipart/form-data" },
  });
  return normalize(res.data.data);
};

export const updateProductStatus = async (id, status) => {
  const { url, method } = buildUrl(SummaryApi.updateProductStatus, { id });
  const res = await api({ url, method, data: { status } });
  return normalize(res.data.data);
};

export const deleteProduct = async (id) => {
  const { url, method } = buildUrl(SummaryApi.deleteProduct, { id });
  const res = await api({ url, method });
  return res.data;
};