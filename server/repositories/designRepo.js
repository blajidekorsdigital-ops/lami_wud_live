import Design from "../models/Design.js";

export const createDesignRepo = async (data) => {
  return await Design.create(data);
};

export const getAllDesignsRepo = async (filter, skip, limit, paginate = true) => {
  let query = Design.find(filter)
    .populate("collection", "collectionName type")
    .sort({ createdAt: -1 });

  if (paginate) {
    query = query.skip(skip).limit(limit);
  }
  return await query;
};

export const countDesignsRepo = async (filter = {}) => {
  return await Design.countDocuments(filter);
};

export const getDesignByIdRepo = async (id) => {
  return await Design.findById(id).populate("collection", "collectionName type");
};

export const updateDesignRepo = async (id, updateData) => {
  return await Design.findByIdAndUpdate(
    id,
    { $set: updateData },
    { returnDocument: "after", runValidators: true }
  ).populate("collection", "collectionName type");
};

export const deleteDesignRepo = async (id) => {
  return await Design.findByIdAndDelete(id);
};

export const updateDesignStatusRepo = async (id, status) => {
  return await Design.findByIdAndUpdate(
    id,
    { $set: { status } },
    { returnDocument: "after", runValidators: true }
  ).populate("collection", "collectionName type");
};