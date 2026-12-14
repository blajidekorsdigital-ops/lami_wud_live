// import Design from "../models/Design.js";

// export const createDesignRepo = async (data) => {
//   return await Design.create(data);
// };

// export const getAllDesignsRepo = async (filter, skip, limit, paginate = true) => {
//   let query = Design.find(filter)
//     .populate("collection", "collectionName type")
//     .sort({ createdAt: -1 });

//   if (paginate) {
//     query = query.skip(skip).limit(limit);
//   }
//   return await query;
// };

// export const countDesignsRepo = async (filter = {}) => {
//   return await Design.countDocuments(filter);
// };

// export const getDesignByIdRepo = async (id) => {
//   return await Design.findById(id).populate("collection", "collectionName type");
// };

// export const updateDesignRepo = async (id, updateData) => {
//   return await Design.findByIdAndUpdate(
//     id,
//     { $set: updateData },
//     { returnDocument: "after", runValidators: true }
//   ).populate("collection", "collectionName type");
// };

// export const deleteDesignRepo = async (id) => {
//   return await Design.findByIdAndDelete(id);
// };

// export const updateDesignStatusRepo = async (id, status) => {
//   return await Design.findByIdAndUpdate(
//     id,
//     { $set: { status } },
//     { returnDocument: "after", runValidators: true }
//   ).populate("collection", "collectionName type");
// };


import Design from "../models/Design.js";

// Create single design
export const createDesignRepo = async (data) => {
  return await Design.create(data);
};

// Create multiple designs (Bulk Upload)
export const createBulkDesignsRepo = async (designs) => {
  return await Design.insertMany(designs, {
    ordered: true,
  });
};

// Get all designs
export const getAllDesignsRepo = async (
  filter = {},
  skip = 0,
  limit = 10,
  paginate = true
) => {
  let query = Design.find(filter)
    .populate("materialImages.collection", "collectionName type")
    .sort({ createdAt: -1 });

  if (paginate) {
    query = query.skip(skip).limit(limit);
  }

  return await query;
};

// Count designs
export const countDesignsRepo = async (filter = {}) => {
  return await Design.countDocuments(filter);
};

// Get design by ID
export const getDesignByIdRepo = async (id) => {
  return await Design.findById(id).populate(
    "materialImages.collection",
    "collectionName type"
  );
};

// Update individual design
export const updateDesignRepo = async (id, updateData) => {
  return await Design.findByIdAndUpdate(
    id,
    { $set: updateData },
    {
      returnDocument: "after",
      runValidators: true,
    }
  ).populate("materialImages.collection", "collectionName type");
};

// Delete individual design
export const deleteDesignRepo = async (id) => {
  return await Design.findByIdAndDelete(id);
};

// Update design status
export const updateDesignStatusRepo = async (id, status) => {
  return await Design.findByIdAndUpdate(
    id,
    {
      $set: {
        "materialImages.$[].status": status,
      },
    },
    {
      returnDocument: "after",
      runValidators: true,
    }
  ).populate("materialImages.collection", "collectionName type");
};