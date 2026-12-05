import blogRepository from "../repositories/blogRepo.js";
import * as categoryRepo from "../repositories/categoryRepo.js";
import { deleteFromCloudinary } from "../utils/cloudinaryUtil.js";

const create = async (data, user) => {
  if (!data.category) {
    throw new Error("Category is required");
  }

  const category = await categoryRepo.getCategoryByIdRepo(data.category);
  if (!category) {
    throw new Error("Invalid category selected");
  }

  const blog = await blogRepository.create({
    ...data,
    createdBy: user.id,
  });

  return blog;
};

const getAll = async (query = {}) => {
  const filter = {};
  if (query.status) {
    filter.status = query.status;
  }
  if (query.category) {
    filter.category = query.category;
  }
  return await blogRepository.findAll(filter);
};

const getById = async (id) => {
  const blog = await blogRepository.findById(id);

  if (!blog) {
    throw new Error("Blog not found");
  }

  return blog;
};

const resolveCreatedById = (createdBy) => {
  if (!createdBy) return null;
  return (createdBy._id || createdBy).toString();
};

const update = async (id, data, user) => {
  const blog = await blogRepository.findById(id);

  if (!blog) {
    throw new Error("Blog not found");
  }

  const userId = (user.id || user._id)?.toString();
  const createdById = resolveCreatedById(blog.createdBy);

  const isOwner = createdById === userId;
  const isElevated = ["superAdmin", "admin", "owner"].includes(user.role);

  if (!isOwner && !isElevated) {
    throw new Error("Not authorized to update");
  }

  const payload = { ...data };

  if (payload.category) {
    const category = await categoryRepo.getCategoryByIdRepo(payload.category);
    if (!category) {
      throw new Error("Invalid category selected");
    }
  }

  if (typeof payload.tags === "string") {
    payload.tags = JSON.parse(payload.tags || "[]");
  }

  if (typeof payload.content === "string") {
    payload.content = JSON.parse(payload.content || "[]");
  }

  const oldHeroId = blog.heroimage?.publicId;
  const oldImageIds = (blog.content || [])
    .filter((c) => c.type === "image" && c.imageurl?.publicId)
    .map((c) => c.imageurl.publicId);

  const updated = await blogRepository.update(id, payload);

  const toDelete = [];

  if (
    oldHeroId &&
    payload.heroimage?.publicId &&
    payload.heroimage.publicId !== oldHeroId
  ) {
    toDelete.push(oldHeroId);
  }

  if (Array.isArray(payload.content)) {
    const keep = new Set(
      payload.content
        .filter((c) => c.type === "image" && c.imageurl?.publicId)
        .map((c) => c.imageurl.publicId)
    );
    oldImageIds.forEach((pid) => {
      if (!keep.has(pid)) toDelete.push(pid);
    });
  }

  for (const pid of toDelete) {
    try {
      await deleteFromCloudinary(pid);
    } catch (err) {
      console.error("Blog image cleanup failed:", pid, err.message);
    }
  }

  return updated;
};

const remove = async (id, user) => {
  const blog = await blogRepository.findById(id);

  if (!blog) {
    throw new Error("Blog not found");
  }

  const userId = (user.id || user._id)?.toString();
  const createdById = resolveCreatedById(blog.createdBy);

  const isOwner = createdById === userId;
  const isElevated =
    user.role === "superAdmin" || user.role === "admin";

  if (!isOwner && !isElevated) {
    throw new Error("Not authorized to delete");
  }

  if (blog.heroimage?.publicId) {
    await deleteFromCloudinary(blog.heroimage.publicId);
  }

  if (blog.content?.length) {
    for (const block of blog.content) {
      if (block.type === "image" && block.imageurl?.publicId) {
        await deleteFromCloudinary(block.imageurl.publicId);
      }
    }
  }

  await blogRepository.deleteBlog(id);

  return true;
};

export default {
  create,
  getAll,
  getById,
  update,
  remove,
};