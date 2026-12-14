import api from "@/lib/apiClient";
import SummaryApi, { buildUrl } from "@/constants/SummaryApi";

const normalize = (d) => {
  const materials = (d.materialImages || []).map((m, i) => ({
    id: m._id,
    url: m.url,
    name: m.designName || "",
    seriesId: m.collection?._id || m.collection || "",
    seriesName: m.collection?.collectionName || "",
    description: m.shortDescription || "",
    sizes: m.availableSheetSizes || [],
    finish: m.finishTextures || [],
    appliedImages: [...(m.interiorImages || []), ...(i === 0 ? d.interiorImages || [] : [])]
      .map((img) => ({ id: img._id, url: img.url })),
  }));
  const common = d.materialImages?.[0] || {};
  const first = materials[0] || {};

  return {
    ...first,
    id: d._id,
    materials,
    materialImage: first.url || "",
    appliedImage: first.appliedImages?.[0]?.url || "",
    features: common.featureHighlights || [],
    status: common.status,
    visible: !!common.catalogueVisibility,
    isNew: !!common.isNewArrival,
    date: d.createdAt,
  };
};

export const getDecorDesigns = async ({
  page = 1,
  limit = 10,
  search = "",
  series = "all",
  status = "all",
} = {}) => {
  const params = { page, limit };
  if (search.trim()) params.search = search.trim();
  if (series !== "all") params.collection = series;
  if (status !== "all") params.status = status;

  const { url, method } = SummaryApi.getDecorDesigns;
  const res = await api({ url, method, params });

  const { summary, designs, pagination } = res.data.data;

  const bySeries = {};
  (summary.collections || []).forEach((c) => {
    bySeries[c.collectionId] = c.count;
  });

  return {
    data: designs.map(normalize),
    total: pagination.total,
    stats: {
      total: summary.totalDesigns,
      newArrivals: summary.newArrivals,
      bySeries,
    },
  };
};

const buildDesignForm = ({ materials, features, status, visible, isNew }) => {
  const fd = new FormData();
  const list = materials.map((m, i) => {
    if (m.file) fd.append(`material_${i}`, m.file);
    m.appliedImages.filter((x) => x.file).forEach((x) => fd.append(`interior_${i}`, x.file));
    return {
      id: m.id,
      designName: m.name.trim(),
      collection: m.seriesId,
      shortDescription: m.description.trim(),
      availableSheetSizes: m.sizes,
      finishTextures: m.finish,
      removeInteriorImageIds: m.originalImageIds.filter(
        (id) => !m.appliedImages.some((x) => x.id === id)
      ),
    };
  });
  fd.append("materials", JSON.stringify(list));
  fd.append("featureHighlights", JSON.stringify(features));
  fd.append("status", status);
  fd.append("catalogueVisibility", String(visible));
  fd.append("isNewArrival", String(isNew));
  return fd;
};

export const createDesign = async (payload) => {
  const { url, method } = SummaryApi.createDecor;
  const res = await api({
    url,
    method,
    data: buildDesignForm(payload),
    headers: { "Content-Type": "multipart/form-data" },
  });
  return normalize(res.data.data);
};

export const updateDesign = async (id, payload) => {
  const { url, method } = buildUrl(SummaryApi.updateDecor, { id });
  const res = await api({
    url,
    method,
    data: buildDesignForm(payload),
    headers: { "Content-Type": "multipart/form-data" },
  });
  return normalize(res.data.data);
};

export const deleteDesign = async (id) => {
  const { url, method } = buildUrl(SummaryApi.deleteDecor, { id });
  const res = await api({ url, method });
  return res.data;
};