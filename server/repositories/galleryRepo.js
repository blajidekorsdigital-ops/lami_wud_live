import mongoose from "mongoose";
import Gallery from "../models/Gallery.js";
import Category from "../models/Category.js";

const isValidObjectId = (id) =>
  /^[a-f\d]{24}$/i.test(String(id)) && mongoose.Types.ObjectId.isValid(id);

// Safely populate Category refs without crashing on legacy string categories
const attachCategories = async (docs) => {
  const isArray = Array.isArray(docs);
  const list = (isArray ? docs : docs ? [docs] : []).map((d) =>
    typeof d?.toObject === "function" ? d.toObject() : d
  );

  const validIds = [
    ...new Set(
      list
        .flatMap((g) => g?.categories || [])
        .map((c) => String(c))
        .filter(isValidObjectId)
    ),
  ];

  const categories = validIds.length
    ? await Category.find({ _id: { $in: validIds } })
        .select("_id name slug")
        .lean()
    : [];

  const catMap = new Map(categories.map((c) => [String(c._id), c]));

  const mapped = list.map((g) => ({
    ...g,
    categories: (g.categories || []).map((c) => {
      const key = String(c);
      return catMap.get(key) || c;
    }),
  }));

  return isArray ? mapped : mapped[0] || null;
};

// 1. Create Gallery
export const createGalleryRepo = async (data) => {
  const created = await Gallery.create(data);
  return await attachCategories(created);
};

// 2. Get All Galleries
export const getAllGalleriesRepo = async (
  filter = {},
  skip = 0,
  limit = 10,
  paginate = true
) => {
  let query = Gallery.find(filter).sort({ createdAt: -1 });

  if (paginate) {
    query = query.skip(skip).limit(limit);
  }

  const docs = await query;
  return await attachCategories(docs);
};

// 3. Count Gallery Documents (for pagination)
export const countGalleriesRepo = async (filter = {}) => {
  return await Gallery.countDocuments(filter);
};

// 5. Get Gallery By ID
export const getGalleryByIdRepo = async (id) => {
  const doc = await Gallery.findById(id);
  return await attachCategories(doc);
};

// 6. Update Gallery
export const updateGalleryRepo = async (id, updateData) => {
  const updated = await Gallery.findByIdAndUpdate(
    id,
    { $set: updateData },
    {
      returnDocument: "after",
      runValidators: true,
    }
  );
  return await attachCategories(updated);
};

// 7. Update Gallery Status
export const updateGalleryStatusRepo = async (id, status) => {
  const updated = await Gallery.findByIdAndUpdate(
    id,
    { $set: { status } },
    {
      returnDocument: "after",
      runValidators: true,
    }
  );
  return await attachCategories(updated);
};

export const getGalleryCountsRepo = async () => {
  const recentlyAddedDate = new Date();
  recentlyAddedDate.setDate(recentlyAddedDate.getDate() - 30);

  const [totalImages, activeImages, recentlyAddedImages, categories] =
    await Promise.all([
      Gallery.aggregate([
        {
          $project: {
            imageCount: { $size: { $ifNull: ["$images", []] } },
          },
        },
        {
          $group: {
            _id: null,
            total: { $sum: "$imageCount" },
          },
        },
      ]),

      Gallery.aggregate([
        { $match: { status: "Active" } },
        {
          $project: {
            imageCount: { $size: { $ifNull: ["$images", []] } },
          },
        },
        {
          $group: {
            _id: null,
            total: { $sum: "$imageCount" },
          },
        },
      ]),

      Gallery.aggregate([
        { $match: { createdAt: { $gte: recentlyAddedDate } } },
        {
          $project: {
            imageCount: { $size: { $ifNull: ["$images", []] } },
          },
        },
        {
          $group: {
            _id: null,
            total: { $sum: "$imageCount" },
          },
        },
      ]),

      Gallery.distinct("categories"),
    ]);

  return {
    totalImages: totalImages[0]?.total || 0,
    activeImages: activeImages[0]?.total || 0,
    categories: categories.length,
    recentlyAdded: recentlyAddedImages[0]?.total || 0,
  };
};

// Get unique gallery categories (ignore legacy non-ObjectId strings)
export const getAllGalleryCategoriesRepo = async () => {
  const rawIds = await Gallery.distinct("categories");
  const validIds = rawIds.filter(isValidObjectId);
  if (!validIds.length) return [];

  return await Category.find({ _id: { $in: validIds } })
    .select("_id name slug")
    .sort({ name: 1 });
};

// 8. Delete Gallery
export const deleteGalleryRepo = async (id) => {
  return await Gallery.findByIdAndDelete(id);
};