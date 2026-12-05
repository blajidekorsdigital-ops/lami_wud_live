import mongoose from "mongoose";
import Blog from "../models/Blog.js";
import Category from "../models/Category.js";

const isValidObjectId = (id) =>
  /^[a-f\d]{24}$/i.test(String(id)) && mongoose.Types.ObjectId.isValid(id);

const attachCategory = async (docs) => {
  const isArray = Array.isArray(docs);
  const list = (isArray ? docs : docs ? [docs] : []).map((d) =>
    typeof d?.toObject === "function" ? d.toObject() : d
  );

  const validIds = [
    ...new Set(
      list
        .map((b) => (b?.category ? String(b.category) : ""))
        .filter(isValidObjectId)
    ),
  ];

  const categories = validIds.length
    ? await Category.find({ _id: { $in: validIds } })
        .select("_id name slug")
        .lean()
    : [];

  const catMap = new Map(categories.map((c) => [String(c._id), c]));

  const mapped = list.map((b) => {
    const key = b?.category ? String(b.category) : "";
    return {
      ...b,
      category: catMap.get(key) || b.category,
    };
  });

  return isArray ? mapped : mapped[0] || null;
};

// Create Blog
const create = async (data) => {
  const created = await Blog.create(data);
  const populated = await Blog.findById(created._id).populate(
    "createdBy",
    "name email role"
  );
  return await attachCategory(populated);
};

// Get All Blogs
const findAll = async (filter = {}) => {
  const docs = await Blog.find(filter)
    .populate("createdBy", "name email role")
    .sort({ createdAt: -1 });
  return await attachCategory(docs);
};

// Get Blog By ID
const findById = async (id) => {
  const doc = await Blog.findById(id).populate("createdBy", "name email role");
  return await attachCategory(doc);
};

// Update Blog
const update = async (id, data) => {
  const blog = await Blog.findById(id);
  if (!blog) return null;

  Object.assign(blog, data);
  await blog.save();

  const populated = await Blog.findById(blog._id).populate(
    "createdBy",
    "name email role"
  );
  return await attachCategory(populated);
};

// Delete Blog
const deleteBlog = async (id) => {
  return await Blog.findByIdAndDelete(id);
};

export default {
  create,
  findAll,
  findById,
  update,
  deleteBlog,
};