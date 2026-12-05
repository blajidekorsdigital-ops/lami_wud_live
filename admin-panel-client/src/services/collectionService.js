import api from "@/lib/apiClient";
import SummaryApi, { buildUrl } from "@/constants/SummaryApi";

const normalize = (c) => ({
  id: c._id,
  type: c.type, // "Collection"
  name: c.collectionName,
  description: c.shortDescription || "",
  cover: c.coverImage?.url || "",
  status: c.status, // "Published" | "Draft"
});

export const getCollections = async () => {
  const { url, method } = SummaryApi.getCollections;
  const res = await api({
    url,
    method,
    params: { paginate: "false" },
  });

  return {
    data: res.data.data.collections.map(normalize),
    summary: res.data.data.summary,
  };
};

export const listSeries = async () => {
  const { data } = await getCollections();
  return { data, total: data.length, stats: null };
};

export const createCollection = async (payload) => {
  const fd = new FormData();
  fd.append("type", "Collection");
  fd.append("collectionName", payload.name);
  fd.append("shortDescription", payload.description || "");
  fd.append("status", payload.status);
  if (payload.file) fd.append("coverImage", payload.file);

  const { url, method } = SummaryApi.createCollection;
  const res = await api({
    url,
    method,
    data: fd,
    headers: { "Content-Type": "multipart/form-data" },
  });
  return normalize(res.data.data);
};

export const deleteCollection = async (id) => {
  const { url, method } = buildUrl(SummaryApi.deleteCollection, { id });
  const res = await api({ url, method });
  return res.data;
};