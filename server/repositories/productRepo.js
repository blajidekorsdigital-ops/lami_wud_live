import Product from "../models/Product.js";

export const createProductRepo = async (data) => {
  const created = await Product.create(data);
  return await Product.findById(created._id).populate("category");
};

export const getAllProductsRepo = async (filter, skip, limit, paginate = true) => {
  let query = Product.find(filter)
    .populate("category")
    .sort({ createdAt: -1 });

  if (paginate) {
    query = query.skip(skip).limit(limit);
  }
  return await query;
};

export const countProductsRepo = async (filter = {}) => {
  return await Product.countDocuments(filter);
};

export const getProductCountsRepo = async () => {
  const [total, published, drafts, usedCategories] = await Promise.all([
    Product.countDocuments(),
    Product.countDocuments({ status: "Published" }),
    Product.countDocuments({ status: "Draft" }),
    Product.distinct("category"),
  ]);

  return {
    total,
    published,
    drafts,
    usedCategoryIds: usedCategories.map((id) => String(id)),
  };
};

export const getProductByIdRepo = async (id) => {
  return await Product.findById(id).populate("category");
};

export const getProductByCategoryIdRepo = async (categoryId) => {
  return await Product.findOne({ category: categoryId }).populate("category");
};

export const getProductBySlugRepo = async (slug) => {
  return await Product.findOne({ slug }).populate("category");
};

export const updateProductRepo = async (id, updateData) => {
  return await Product.findByIdAndUpdate(
    id,
    { $set: updateData },
    { returnDocument: "after", runValidators: true }
  ).populate("category");
};

export const updateProductStatusRepo = async (id, status) => {
  return await Product.findByIdAndUpdate(
    id,
    { $set: { status } },
    { returnDocument: "after", runValidators: true }
  ).populate("category");
};

export const deleteProductRepo = async (id) => {
  return await Product.findByIdAndDelete(id);
};