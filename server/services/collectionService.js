import * as collectionRepo from "../repositories/collectionRepo.js";
import { uploadToCloudinary, deleteFromCloudinary } from "../utils/cloudinaryUtil.js";
import { paginationHelper } from "../utils/paginationHelper.js";
import Design from "../models/Design.js";

const COLLECTION_FOLDER = "lami-wuds/collections";

const uploadCollectionImage = async (file) => {
  if (!file) return null;

  const result = await uploadToCloudinary(file.buffer, COLLECTION_FOLDER, "image");
  return {
    url: result.url,
    public_id: result.publicId,
    originalFilename: file.originalname,
  };
};

export const createCollectionService = async (data, coverImageFile = null) => {
  let uploadedImage = null;

  try {
    if (!data.collectionName?.trim()) {
      throw new Error("Series name is required");
    }

    if (coverImageFile) {
      uploadedImage = await uploadCollectionImage(coverImageFile);
    }

    const collectionData = {
      ...data,
      type: "Collection",
      collectionName: data.collectionName.trim(),
      coverImage: uploadedImage,
    };

    return await collectionRepo.createCollectionRepo(collectionData);
  } catch (error) {
    if (uploadedImage?.public_id) {
      await deleteFromCloudinary(uploadedImage.public_id).catch(() => {});
    }
    throw error;
  }
};

export const getAllCollectionsService = async (query = {}) => {
  const { paginate, page, limit, skip } = paginationHelper(query);
  const filter = { type: "Collection" };

  if (query.status) {
    filter.status = query.status;
  }

  if (query.search) {
    filter.collectionName = { $regex: query.search, $options: "i" };
  }

  const [collections, total, summary] = await Promise.all([
    collectionRepo.getAllCollectionsRepo(filter, skip, limit, paginate),
    collectionRepo.countCollectionsRepo(filter),
    collectionRepo.getCollectionCountsRepo(),
  ]);

  return {
    summary,
    collections,
    pagination: {
      total,
      page: paginate ? page : 1,
      limit: paginate ? limit : total,
      totalPages: paginate ? Math.ceil(total / limit) : 1,
    },
  };
};

export const getCollectionByIdService = async (id) => {
  const collection = await collectionRepo.getCollectionByIdRepo(id);
  if (!collection) {
    throw new Error("Series not found");
  }
  return collection;
};

export const updateCollectionService = async (id, data, coverImageFile) => {
  const existingCollection = await collectionRepo.getCollectionByIdRepo(id);
  if (!existingCollection) {
    throw new Error("Series not found");
  }

  const updateData = { ...data, type: "Collection" };
  delete updateData.coverImage;

  let newUploadedImage = null;

  if (coverImageFile) {
    const uploadedImage = await uploadToCloudinary(coverImageFile.buffer, COLLECTION_FOLDER);
    newUploadedImage = {
      url: uploadedImage.url,
      public_id: uploadedImage.publicId,
      originalFilename: coverImageFile.originalname,
    };
    updateData.coverImage = newUploadedImage;
  }

  try {
    const updatedCollection = await collectionRepo.updateCollectionRepo(id, updateData);
    if (!updatedCollection) {
      throw new Error("Failed to update series");
    }

    if (newUploadedImage && existingCollection.coverImage?.public_id) {
      await deleteFromCloudinary(existingCollection.coverImage.public_id).catch((err) => {
        console.error("Old series image deletion failed:", err);
      });
    }

    return updatedCollection;
  } catch (error) {
    if (newUploadedImage?.public_id) {
      await deleteFromCloudinary(newUploadedImage.public_id).catch(() => {});
    }
    throw error;
  }
};

export const deleteCollectionService = async (id) => {
  const collection = await collectionRepo.getCollectionByIdRepo(id);
  if (!collection) {
    throw new Error("Series not found");
  }

  const linked = await Design.countDocuments({ collection: id });
  if (linked > 0) {
    throw new Error(
      `Cannot delete "${collection.collectionName}" because ${linked} design${
        linked > 1 ? "s are" : " is"
      } linked to it`
    );
  }

  await collectionRepo.deleteCollectionRepo(id);

  if (collection.coverImage?.public_id) {
    await deleteFromCloudinary(collection.coverImage.public_id).catch((err) => {
      console.error("Cloudinary image deletion failed:", err);
    });
  }

  return {
    message: "Series deleted successfully",
    deletedCollection: collection,
  };
};