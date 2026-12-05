import api from "@/lib/apiClient";
import SummaryApi, { buildUrl } from "@/constants/SummaryApi";
import { serializeBlock } from "@/utils/blogBlocks";

// Backend envelope: { success, message, data }

const wordCount = (content = []) =>
  content
    .flatMap((c) => [c.text, ...(c.items || [])])
    .filter(Boolean)
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;

// backend blog -> frontend shape
const normalize = (b) => {
  const content = b.content || [];
  const firstText = content.find((c) => c.type === "text" && c.text)?.text || "";

  const categoryId =
    b.category?._id || (typeof b.category === "string" ? b.category : "");
  const categoryName =
    b.category?.name ||
    (typeof b.category === "string" && !/^[a-f\d]{24}$/i.test(b.category)
      ? b.category
      : "");

  return {
    id: b._id,
    slug: b.slug,
    title: b.title,
    categoryId,
    category: categoryName,
    tags: b.tags || [],
    author: b.author || "",
    content, // raw blocks (edit drawer ku)
    description: firstText.length > 140 ? `${firstText.slice(0, 140)}…` : firstText,
    image: b.heroimage?.url || "",
    status: b.status === "published" ? "Published" : "Draft",
    readMinutes: Math.max(1, Math.ceil(wordCount(content) / 200)),
    date: b.createdAt,
  };
};

export const getBlogs = async ({
  page = 1,
  limit = 5,
  search = "",
  status = "all",
} = {}) => {
  const { url, method } = SummaryApi.getBlogs;
  const res = await api({ url, method });

  const all = (res.data.data || []).map(normalize);

  const stats = {
    total: all.length,
    published: all.filter((b) => b.status === "Published").length,
    drafts: all.filter((b) => b.status === "Draft").length,
    categories: new Set(all.map((b) => b.categoryId || b.category).filter(Boolean)).size,
  };

  const q = search.trim().toLowerCase();
  let list = all;
  if (status !== "all") list = list.filter((b) => b.status === status);
  if (q) {
    list = list.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q) ||
        b.tags.some((t) => t.toLowerCase().includes(q))
    );
  }

  const start = (page - 1) * limit;
  return { data: list.slice(start, start + limit), total: list.length, stats };
};

// backend "author" required, adhanaala login user name anuppurom
const getAuthor = () => {
  try {
    const u = JSON.parse(localStorage.getItem("user") || "null");
    return u?.username || u?.email || "Admin";
  } catch {
    return "Admin";
  }
};

// multer fields: "heroImage" (1 file), "image" (content images)
// content = JSON blocks, imagePositions = pudhu image blocks-oda index
const buildBlogFormData = ({ title, category, tags, status, blocks, heroFile, author }) => {
  const fd = new FormData();
  fd.append("title", title);
  fd.append("category", category);
  fd.append("tags", JSON.stringify(tags));
  fd.append("status", status.toLowerCase()); // "draft" | "published"
  if (author) fd.append("author", author);

  const content = [];
  const positions = [];

  blocks.forEach((b) => {
    const out = serializeBlock(b);
    if (!out) return;
    if (b.type === "image" && b.file) {
      positions.push(content.length);
      fd.append("image", b.file); // order = positions order
    }
    content.push(out);
  });

  fd.append("content", JSON.stringify(content));
  fd.append("imagePositions", JSON.stringify(positions));
  if (heroFile) fd.append("heroImage", heroFile);

  return fd;
};

// payload: { title, category, tags[], status, blocks[], heroFile }
export const createBlog = async (payload) => {
  const { url, method } = SummaryApi.createBlog;
  const res = await api({
    url,
    method,
    data: buildBlogFormData({ ...payload, author: getAuthor() }),
    headers: { "Content-Type": "multipart/form-data" },
  });
  return normalize(res.data.data);
};

export const updateBlog = async (id, payload) => {
  const { url, method } = buildUrl(SummaryApi.updateBlog, { id });
  const res = await api({
    url,
    method,
    data: buildBlogFormData(payload),
    headers: { "Content-Type": "multipart/form-data" },
  });
  return normalize(res.data.data);
};

export const deleteBlog = async (id) => {
  const { url, method } = buildUrl(SummaryApi.deleteBlog, { id });
  const res = await api({ url, method });
  return res.data;
};