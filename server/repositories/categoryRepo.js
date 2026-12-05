import Category from "../models/Category.js";

export const createCategoryRepo = async (data) => {
  return await Category.create(data);
};

export const getAllCategoriesRepo = async (filter, skip, limit, paginate = true) => {
  let query = Category.find(filter).sort({ createdAt: -1 });
  if (paginate) {
    query = query.skip(skip).limit(limit);
  }
  return await query;
};

export const countCategoriesRepo = async (filter = {}) => {
  return await Category.countDocuments(filter);
};

export const getCategoryCountsRepo = async () => {
  const [total, published, drafts] = await Promise.all([
    Category.countDocuments(),
    Category.countDocuments({ status: "Published" }),
    Category.countDocuments({ status: "Draft" }),
  ]);

  return { total, published, drafts };
};

export const getCategoryDropdownRepo = async (filter = {}) => {
  return await Category.find(filter)
    .select(
      "_id name slug description image features bestFor thicknessOptions availableSizes core colors status"
    )
    .sort({ name: 1 });
};

export const getCategoryByIdRepo = async (id) => {
  return await Category.findById(id);
};

export const getCategoryByNameRepo = async (name) => {
  return await Category.findOne({
    name: {
      $regex: `^${name.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`,
      $options: "i",
    },
  });
};

export const getCategoryBySlugRepo = async (slug) => {
  return await Category.findOne({ slug });
};

export const updateCategoryRepo = async (id, updateData) => {
  return await Category.findByIdAndUpdate(
    id,
    { $set: updateData },
    { returnDocument: "after", runValidators: true }
  );
};

export const updateCategoryStatusRepo = async (id, status) => {
  return await Category.findByIdAndUpdate(
    id,
    { $set: { status } },
    { returnDocument: "after", runValidators: true }
  );
};

export const deleteCategoryRepo = async (id) => {
  return await Category.findByIdAndDelete(id);
};