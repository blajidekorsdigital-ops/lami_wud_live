import api from "@/lib/apiClient";
import SummaryApi, { buildUrl } from "@/constants/SummaryApi";

const normalize = (d) => ({
  id: d._id,
  name: d.designName,
  seriesId: d.collection?._id || d.collection || "",
  seriesName: d.collection?.collectionName || "",
  description: d.shortDescription || "",
  materialImages: (d.materialImages || []).map((img) => ({ url: img.url, id: img._id })),
  appliedImages: (d.interiorImages || []).map((img) => ({ url: img.url, id: img._id })),
  materialImage: d.materialImages?.[0]?.url || "",
  appliedImage: d.interiorImages?.[0]?.url || "",
  sizes: d.availableSheetSizes || [],
  finish: d.finishTextures || [],
  features: d.featureHighlights || [],
  status: d.status,
  visible: !!d.catalogueVisibility,
  isNew: !!d.isNewArrival,
  date: d.createdAt,
});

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

const buildDesignForm = ({ materialFiles, appliedFiles, ...fields }) => {
  const fd = new FormData();
  Object.entries(fields).forEach(([k, v]) => {
    if (v === undefined || v === null || v === "") return;
    fd.append(k, Array.isArray(v) ? JSON.stringify(v) : v);
  });
  (materialFiles || []).forEach((f) => fd.append("materialImages", f));
  (appliedFiles || []).forEach((f) => fd.append("interiorImages", f));
  return fd;
};

export const createDesign = async (payload) => {
  const { url, method } = SummaryApi.createDecor;
  const res = await api({
    url,
    method,
    data: buildDesignForm({
      designName: payload.name,
      collection: payload.seriesId,
      shortDescription: payload.description,
      availableSheetSizes: payload.sizes,
      finishTextures: payload.finish,
      featureHighlights: payload.features,
      status: payload.status,
      catalogueVisibility: payload.visible ? "true" : "false",
      isNewArrival: payload.isNew ? "true" : "false",
      materialFiles: payload.materialFiles,
      appliedFiles: payload.appliedFiles,
    }),
    headers: { "Content-Type": "multipart/form-data" },
  });
  return normalize(res.data.data);
};

export const updateDesign = async (id, payload) => {
  const { url, method } = buildUrl(SummaryApi.updateDecor, { id });
  const res = await api({
    url,
    method,
    data: buildDesignForm({
      designName: payload.name,
      collection: payload.seriesId,
      shortDescription: payload.description,
      availableSheetSizes: payload.sizes,
      finishTextures: payload.finish,
      featureHighlights: payload.features,
      status: payload.status,
      catalogueVisibility: payload.visible ? "true" : "false",
      isNewArrival: payload.isNew ? "true" : "false",
      materialFiles: payload.materialFiles,
      appliedFiles: payload.appliedFiles,
      removeMaterialImageIds: payload.removeMaterialImageIds?.length
        ? payload.removeMaterialImageIds
        : undefined,
      removeInteriorImageIds: payload.removeInteriorImageIds?.length
        ? payload.removeInteriorImageIds
        : undefined,
    }),
    headers: { "Content-Type": "multipart/form-data" },
  });
  return normalize(res.data.data);
};

export const deleteDesign = async (id) => {
  const { url, method } = buildUrl(SummaryApi.deleteDecor, { id });
  const res = await api({ url, method });
  return res.data;
};