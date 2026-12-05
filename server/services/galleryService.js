import mongoose from "mongoose";
import * as galleryRepo from "../repositories/galleryRepo.js";
import Category from "../models/Category.js";
import {
  uploadToCloudinary,
  deleteFromCloudinary,
} from "../utils/cloudinaryUtil.js";
import { paginationHelper } from "../utils/paginationHelper.js";

const GALLERY_FOLDER = "lami-wuds/gallery";

// 1. Prepare Categories (Array of Category ObjectIds)
const prepareCategories = (categories) => {
  if (!categories) return [];

  if (typeof categories === "string") {
    try {
      const parsed = JSON.parse(categories);
      categories = Array.isArray(parsed) ? parsed : [categories];
    } catch {
      categories = [categories];
    }
  }

  if (!Array.isArray(categories)) {
    categories = [categories];
  }

  return [
    ...new Set(
      categories.map((category) => String(category).trim()).filter(Boolean)
    ),
  ];
};

// Validate Category ObjectIds exist in Category collection
const validateCategoryIds = async (categoryIds = []) => {
  for (const id of categoryIds) {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new Error("Invalid category selected");
    }
  }

  const found = await Category.find({ _id: { $in: categoryIds } }).select("_id");
  if (found.length !== categoryIds.length) {
    throw new Error("One or more selected categories are invalid");
  }
};

// 2. Upload Gallery Images
const uploadGalleryImages = async (files = []) => {
  const uploadedImages = [];

  try {
    for (const file of files) {
      const result = await uploadToCloudinary(file.buffer, GALLERY_FOLDER);

      uploadedImages.push({
        url: result.url,
        public_id: result.publicId,
        originalFilename: file.originalname,
      });
    }

    return uploadedImages;
  } catch (error) {
    await deleteGalleryImages(uploadedImages);
    throw error;
  }
};

// 3. Delete Cloudinary Images
const deleteGalleryImages = async (images = []) => {
  for (const image of images) {
    try {
      await deleteFromCloudinary(image.public_id);
    } catch (error) {
      console.error(
        "Gallery image deletion failed:",
        image.public_id,
        error.message
      );
    }
  }
};

// 4. Validate Status
const validateGalleryStatus = (status) => {
  if (!["Active", "Inactive"].includes(status)) {
    throw new Error("Status must be Active or Inactive");
  }
};

// 5. Create Gallery
export const createGalleryService = async (data, imageFiles = []) => {
  let uploadedImages = [];

  try {
    if (!data.imageTitle?.trim()) {
      throw new Error("Image title is required");
    }

    const categories = prepareCategories(data.categories);

    if (categories.length === 0) {
      throw new Error("At least one category is required");
    }

    await validateCategoryIds(categories);

    if (!imageFiles.length) {
      throw new Error("At least one gallery image is required");
    }

    if (data.status !== undefined) {
      validateGalleryStatus(data.status);
    }

    uploadedImages = await uploadGalleryImages(imageFiles);

    const galleryData = {
      imageTitle: data.imageTitle.trim(),
      categories,
      images: uploadedImages,
      status: data.status || "Active",
    };

    return await galleryRepo.createGalleryRepo(galleryData);
  } catch (error) {
    await deleteGalleryImages(uploadedImages);
    throw error;
  }
};

// 6. Get All Galleries
export const getAllGalleriesService = async (query = {}) => {
  const { page, limit, skip, paginate } = paginationHelper(query);

  const filter = {};

  if (query.status) {
    validateGalleryStatus(query.status);
    filter.status = query.status;
  }

  if (query.category) {
    filter.categories = query.category.trim();
  }

  if (query.search) {
    filter.imageTitle = {
      $regex: query.search.trim(),
      $options: "i",
    };
  }

  const [galleries, total, summary, categories] = await Promise.all([
    galleryRepo.getAllGalleriesRepo(filter, skip, limit, paginate),
    galleryRepo.countGalleriesRepo(filter),
    galleryRepo.getGalleryCountsRepo(),
    galleryRepo.getAllGalleryCategoriesRepo(),
  ]);

  return {
    summary,
    categoryList: categories,
    galleries,
    pagination: {
      total,
      page,
      limit,
      totalPages: paginate ? Math.ceil(total / limit) : 1,
    },
  };
};

// 7. Get Gallery By ID
export const getGalleryByIdService = async (id) => {
  const gallery = await galleryRepo.getGalleryByIdRepo(id);

  if (!gallery) {
    throw new Error("Gallery not found");
  }

  return gallery;
};

// 10. Update Gallery
export const updateGalleryService = async (id, data, imageFiles = []) => {
  const existingGallery = await galleryRepo.getGalleryByIdRepo(id);

  if (!existingGallery) {
    throw new Error("Gallery not found");
  }

  const updateData = { ...data };

  if (data.categories !== undefined) {
    const categories = prepareCategories(data.categories);
    if (categories.length === 0) {
      throw new Error("At least one category is required");
    }
    await validateCategoryIds(categories);
    updateData.categories = categories;
  }

  if (data.status !== undefined) {
    validateGalleryStatus(data.status);
  }

  // Images text body la irundhu edukka koodadhu
  delete updateData.images;

  const removeIds = (data.removeImageIds || []).map(String);
  delete updateData.removeImageIds;

  const toRemove = existingGallery.images.filter((img) =>
    removeIds.includes(String(img._id))
  );
  const kept = existingGallery.images.filter(
    (img) => !removeIds.includes(String(img._id))
  );

  let uploadedImages = [];

  try {
    if (imageFiles.length > 0) {
      uploadedImages = await uploadGalleryImages(imageFiles);
    }

    const finalImages = [...kept, ...uploadedImages];

    if (finalImages.length === 0) {
      throw new Error("At least one gallery image is required");
    }

    // Maatram irundha mattum images update
    if (toRemove.length > 0 || uploadedImages.length > 0) {
      updateData.images = finalImages;
    }

    const updatedGallery = await galleryRepo.updateGalleryRepo(id, updateData);

    if (!updatedGallery) {
      throw new Error("Gallery update failed");
    }

    // DB update success aana appuram dhaan Cloudinary la delete
    await deleteGalleryImages(toRemove);

    return updatedGallery;
  } catch (error) {
    await deleteGalleryImages(uploadedImages);
    throw error;
  }
};

// 11. Update Gallery Status
export const updateGalleryStatusService = async (id, status) => {
  if (!status) {
    throw new Error("Status is required");
  }

  validateGalleryStatus(status);

  const existingGallery = await galleryRepo.getGalleryByIdRepo(id);

  if (!existingGallery) {
    throw new Error("Gallery not found");
  }

  return await galleryRepo.updateGalleryStatusRepo(id, status);
};

// 12. Delete Gallery
export const deleteGalleryService = async (id) => {
  const existingGallery = await galleryRepo.getGalleryByIdRepo(id);

  if (!existingGallery) {
    throw new Error("Gallery not found");
  }

  const deletedGallery = await galleryRepo.deleteGalleryRepo(id);

  if (!deletedGallery) {
    throw new Error("Gallery deletion failed");
  }

  await deleteGalleryImages(deletedGallery.images);

  return {
    message: "Gallery deleted successfully",
    deletedGallery,
  };
};