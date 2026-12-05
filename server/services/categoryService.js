import * as categoryRepo from "../repositories/categoryRepo.js";
import Product from "../models/Product.js";
import { uploadToCloudinary, deleteFromCloudinary } from "../utils/cloudinaryUtil.js";
import { paginationHelper } from "../utils/paginationHelper.js";
import Blog from "../models/Blog.js";
import Gallery from "../models/Gallery.js";

const CATEGORY_FOLDER = "lami-wuds/categories";

const toSlug = (text = "") =>
  text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const buildUniqueSlug = async (name, excludeId = null) => {
  const base = toSlug(name) || "category";
  let candidate = base;
  let count = 2;

  while (true) {
    const existing = await categoryRepo.getCategoryBySlugRepo(candidate);
    if (!existing || (excludeId && existing._id.toString() === excludeId.toString())) {
      return candidate;
    }
    candidate = `${base}-${count++}`;
  }
};

const uploadCategoryImage = async (file) => {
  if (!file) return null;
  const result = await uploadToCloudinary(file.buffer, CATEGORY_FOLDER);
  return {
    url: result.url,
    public_id: result.publicId,
    originalFilename: file.originalname,
  };
};

export const createCategoryService = async (data, imageFile = null) => {
  if (!data.name?.trim()) {
    throw new Error("Category name is required");
  }

  const existingName = await categoryRepo.getCategoryByNameRepo(data.name);
  if (existingName) {
    throw new Error("Category name already exists");
  }

  const slug = await buildUniqueSlug(data.name);
  let uploadedImage = null;

  try {
    if (imageFile) {
      uploadedImage = await uploadCategoryImage(imageFile);
    }

    return await categoryRepo.createCategoryRepo({
      ...data,
      name: data.name.trim(),
      slug,
      image: uploadedImage,
    });
  } catch (error) {
    if (uploadedImage?.public_id) {
      await deleteFromCloudinary(uploadedImage.public_id).catch(() => {});
    }
    throw error;
  }
};

export const getAllCategoriesService = async (query = {}) => {
  const { paginate, page, limit, skip } = paginationHelper(query);
  const filter = {};

  if (query.status) {
    filter.status = query.status;
  }
  if (query.search) {
    filter.name = { $regex: query.search, $options: "i" };
  }

  const [categories, total, summary] = await Promise.all([
    categoryRepo.getAllCategoriesRepo(filter, skip, limit, paginate),
    categoryRepo.countCategoriesRepo(filter),
    categoryRepo.getCategoryCountsRepo(),
  ]);

  return {
    summary,
    categories,
    pagination: {
      total,
      page: paginate ? page : 1,
      limit: paginate ? limit : total,
      totalPages: paginate ? Math.ceil(total / limit) : 1,
    },
  };
};

export const getCategoryDropdownService = async (query = {}) => {
  const filter = {};
  if (query.includeDraft !== "true") {
    filter.status = "Published";
  }
  return await categoryRepo.getCategoryDropdownRepo(filter);
};

export const getCategoryByIdService = async (id) => {
  const category = await categoryRepo.getCategoryByIdRepo(id);
  if (!category) {
    throw new Error("Category not found");
  }
  return category;
};

export const updateCategoryService = async (id, data, imageFile = null) => {
  const existingCategory = await categoryRepo.getCategoryByIdRepo(id);
  if (!existingCategory) {
    throw new Error("Category not found");
  }

  const updateData = { ...data };
  delete updateData.image;

  if (updateData.name) {
    updateData.name = updateData.name.trim();
    const existingName = await categoryRepo.getCategoryByNameRepo(updateData.name);
    if (existingName && existingName._id.toString() !== id.toString()) {
      throw new Error("Category name already exists");
    }
    updateData.slug = await buildUniqueSlug(updateData.name, id);
  }

  let newUploadedImage = null;
  const shouldRemoveImage = updateData.removeImage === true;
  delete updateData.removeImage;

  try {
    if (imageFile) {
      newUploadedImage = await uploadCategoryImage(imageFile);
      updateData.image = newUploadedImage;
    } else if (shouldRemoveImage) {
      updateData.image = null;
    }

    const updated = await categoryRepo.updateCategoryRepo(id, updateData);
    if (!updated) {
      throw new Error("Failed to update category");
    }

    if ((newUploadedImage || shouldRemoveImage) && existingCategory.image?.public_id) {
      await deleteFromCloudinary(existingCategory.image.public_id).catch((err) => {
        console.error("Old category image deletion failed:", err);
      });
    }

    return updated;
  } catch (error) {
    if (newUploadedImage?.public_id) {
      await deleteFromCloudinary(newUploadedImage.public_id).catch(() => {});
    }
    throw error;
  }
};

export const updateCategoryStatusService = async (id, status) => {
  const existing = await categoryRepo.getCategoryByIdRepo(id);
  if (!existing) {
    throw new Error("Category not found");
  }
  if (!["Draft", "Published"].includes(status)) {
    throw new Error("Status must be Draft or Published");
  }
  return await categoryRepo.updateCategoryStatusRepo(id, status);
};

export const deleteCategoryService = async (id) => {
  const category = await categoryRepo.getCategoryByIdRepo(id);
  if (!category) {
    throw new Error("Category not found");
  }

  const [linkedProducts, linkedBlogs, linkedGalleries] = await Promise.all([
    Product.countDocuments({ category: id }),
    Blog.countDocuments({ category: id }),
    Gallery.countDocuments({ categories: id }),
  ]);

  if (linkedProducts > 0 || linkedBlogs > 0 || linkedGalleries > 0) {
    throw new Error(
      `Cannot delete "${category.name}" because it is linked to existing products, blogs, or gallery items`
    );
  }

  await categoryRepo.deleteCategoryRepo(id);

  if (category.image?.public_id) {
    await deleteFromCloudinary(category.image.public_id).catch((err) => {
      console.error("Category image deletion failed:", err);
    });
  }

  return {
    message: "Category deleted successfully",
    deletedCategory: category,
  };
};