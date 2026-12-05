import Collection from "../models/Collection.js";

export const createCollectionRepo = async (data) => {
  return await Collection.create(data);
};

export const getAllCollectionsRepo = async (filter, skip, limit, paginate = true) => {
  let query = Collection.find(filter).sort({ createdAt: -1 });
  if (paginate) {
    query = query.skip(skip).limit(limit);
  }
  return await query;
};

export const countCollectionsRepo = async (filter = {}) => {
  return await Collection.countDocuments(filter);
};

export const getCollectionCountsRepo = async () => {
  const base = { type: "Collection" };
  const [total, published, drafts] = await Promise.all([
    Collection.countDocuments(base),
    Collection.countDocuments({ ...base, status: "Published" }),
    Collection.countDocuments({ ...base, status: "Draft" }),
  ]);

  return { total, collections: total, published, drafts };
};

export const getCollectionByIdRepo = async (id) => {
  return await Collection.findById(id);
};

export const updateCollectionRepo = async (id, updateData) => {
  return await Collection.findByIdAndUpdate(
    id,
    { $set: updateData },
    { returnDocument: "after", runValidators: true }
  );
};

export const deleteCollectionRepo = async (id) => {
  return await Collection.findByIdAndDelete(id);
};