import api from "@/lib/apiClient";
import SummaryApi, { buildUrl } from "@/constants/SummaryApi";

// Backend envelope: { success, message, data }

// backend enquiry -> frontend shape
const normalize = (e) => ({
  id: e._id,
  fullName: e.fullName || "",
  mobile: e.phoneNumber || "",
  email: e.emailAddress || "",
  company: e.companyName || "",
  productCategory: e.productCategory || "",
  product: e.product || "",
  colour: e.preferredColour || "",
  thickness: e.preferredThickness || "",
  notes: e.message || "",
  status: e.status,
  date: e.createdAt,
  internalNotes: (e.internalNotes || []).map((n) => ({
    id: n._id,
    text: n.text,
    createdAt: n.createdAt,
  })),
});

// backend search RegExp use pannum, so special characters escape pannrom
const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// -> { data: [...], total, stats: { total, new, contacted, closed } }
export const getInquiries = async ({
  page = 1,
  limit = 10,
  search = "",
  status = "all",
} = {}) => {
  const params = { page, limit };
  if (search.trim()) params.search = escapeRegex(search.trim());
  if (status !== "all") params.status = status;

  const { url, method } = SummaryApi.getInquiries;
  const res = await api({ url, method, params });

  const { summary, enquiries, pagination } = res.data.data;
  return {
    data: enquiries.map(normalize),
    total: pagination.total,
    stats: {
      total: summary.totalInquiries,
      new: summary.newInquiries,
      contacted: summary.contactedInquiries,
      closed: summary.closedInquiries,
    },
  };
};

export const getInquiryById = async (id) => {
  const { url, method } = buildUrl(SummaryApi.getInquiryById, { id });
  const res = await api({ url, method });
  return normalize(res.data.data);
};

// status: "New Inquiry" | "Contacted" | "In_Progress" | "Converted" | "Closed"
export const updateInquiryStatus = async (id, status) => {
  const { url, method } = buildUrl(SummaryApi.updateInquiryStatus, { id });
  const res = await api({ url, method, data: { status } });
  return normalize(res.data.data);
};

export const deleteInquiry = async (id) => {
  const { url, method } = buildUrl(SummaryApi.deleteInquiry, { id });
  const res = await api({ url, method });
  return res.data;
};

export const addInquiryNote = async (id, text) => {
  const { url, method } = buildUrl(SummaryApi.addInquiryNote, { id });
  const res = await api({ url, method, data: { text } });
  return normalize(res.data.data);
};

export const deleteInquiryNote = async (id, noteId) => {
  const { url, method } = buildUrl(SummaryApi.deleteInquiryNote, { id, noteId });
  const res = await api({ url, method });
  return normalize(res.data.data);
};