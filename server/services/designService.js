// import * as designRepo from "../repositories/designRepo.js";
// import * as collectionRepo from "../repositories/collectionRepo.js";
// import { uploadToCloudinary, deleteFromCloudinary } from "../utils/cloudinaryUtil.js";
// import { paginationHelper } from "../utils/paginationHelper.js";

// const DESIGN_FOLDER = "lami-wuds/designs";

// const validateDesignReferences = async (data) => {
//   if (data.collection) {
//     const collection = await collectionRepo.getCollectionByIdRepo(data.collection);
//     if (!collection || collection.type !== "Collection") {
//       throw new Error("Invalid series selected");
//     }
//   }
// };

// const deleteDesignImages = async (images = []) => {
//   for (const image of images) {
//     if (image.public_id) {
//       await deleteFromCloudinary(image.public_id).catch((error) => {
//         console.error("Design image deletion failed:", error);
//       });
//     }
//   }
// };

// const uploadDesignImages = async (files = []) => {
//   const uploadedImages = [];
//   try {
//     for (const file of files) {
//       const result = await uploadToCloudinary(file.buffer, DESIGN_FOLDER);
//       uploadedImages.push({
//         url: result.url,
//         public_id: result.publicId,
//         originalFilename: file.originalname,
//       });
//     }
//     return uploadedImages;
//   } catch (error) {
//     await deleteDesignImages(uploadedImages);
//     throw error;
//   }
// };

// export const createDesignService = async (
//   data,
//   materialImageFiles = [],
//   interiorImageFiles = []
// ) => {
//   if (!data.designName?.trim()) {
//     throw new Error("Design name is required");
//   }

//   await validateDesignReferences(data);

//   let uploadedMaterialImages = [];
//   let uploadedInteriorImages = [];

//   try {
//     uploadedMaterialImages = await uploadDesignImages(materialImageFiles);
//     uploadedInteriorImages = await uploadDesignImages(interiorImageFiles);

//     return await designRepo.createDesignRepo({
//       ...data,
//       designName: data.designName.trim(),
//       materialImages: uploadedMaterialImages,
//       interiorImages: uploadedInteriorImages,
//     });
//   } catch (error) {
//     await deleteDesignImages(uploadedMaterialImages);
//     await deleteDesignImages(uploadedInteriorImages);
//     throw error;
//   }
// };

// export const getAllDesignsService = async (query) => {
//   const filter = {};

//   if (query.collection) filter.collection = query.collection;
//   if (query.status) filter.status = query.status;

//   if (query.catalogueVisibility !== undefined) {
//     filter.catalogueVisibility = query.catalogueVisibility === "true";
//   }

//   if (query.isNewArrival !== undefined) {
//     filter.isNewArrival = query.isNewArrival === "true";
//   }

//   if (query.search) {
//     filter.designName = { $regex: query.search, $options: "i" };
//   }

//   const { page, limit, skip, paginate } = paginationHelper(query);

//   const [designs, total] = await Promise.all([
//     designRepo.getAllDesignsRepo(filter, skip, limit, paginate),
//     designRepo.countDesignsRepo(filter),
//   ]);

//   const collections = await collectionRepo.getAllCollectionsRepo(
//     { type: "Collection" },
//     0,
//     0,
//     false
//   );

//   const [totalDesigns, collectionCounts, newArrivals] = await Promise.all([
//     designRepo.countDesignsRepo({}),
//     Promise.all(
//       collections.map(async (collection) => {
//         const count = await designRepo.countDesignsRepo({
//           collection: collection._id,
//         });
//         return {
//           collectionId: collection._id,
//           collectionName: collection.collectionName,
//           count,
//         };
//       })
//     ),
//     designRepo.countDesignsRepo({ isNewArrival: true }),
//   ]);

//   return {
//     summary: {
//       totalDesigns,
//       collections: collectionCounts,
//       newArrivals,
//     },
//     designs,
//     pagination: {
//       total,
//       page: paginate ? page : 1,
//       limit: paginate ? limit : total,
//       totalPages: paginate ? Math.ceil(total / limit) : 1,
//     },
//   };
// };

// export const getDesignByIdService = async (id) => {
//   const design = await designRepo.getDesignByIdRepo(id);
//   if (!design) throw new Error("Design not found");
//   return design;
// };

// export const updateDesignService = async (
//   id,
//   data,
//   materialImageFiles = [],
//   interiorImageFiles = []
// ) => {
//   const existingDesign = await designRepo.getDesignByIdRepo(id);
//   if (!existingDesign) throw new Error("Design not found");

//   const updateData = { ...data };
//   if (updateData.designName) {
//     updateData.designName = updateData.designName.trim();
//   }

//   await validateDesignReferences(updateData);

//   delete updateData.materialImages;
//   delete updateData.interiorImages;

//   const removeMaterialIds = (updateData.removeMaterialImageIds || []).map(String);
//   const removeInteriorIds = (updateData.removeInteriorImageIds || []).map(String);
//   delete updateData.removeMaterialImageIds;
//   delete updateData.removeInteriorImageIds;

//   const toRemoveMaterial = (existingDesign.materialImages || []).filter((img) =>
//     removeMaterialIds.includes(String(img._id))
//   );
//   const keptMaterial = (existingDesign.materialImages || []).filter(
//     (img) => !removeMaterialIds.includes(String(img._id))
//   );

//   const toRemoveInterior = (existingDesign.interiorImages || []).filter((img) =>
//     removeInteriorIds.includes(String(img._id))
//   );
//   const keptInterior = (existingDesign.interiorImages || []).filter(
//     (img) => !removeInteriorIds.includes(String(img._id))
//   );

//   let uploadedMaterialImages = [];
//   let uploadedInteriorImages = [];

//   try {
//     uploadedMaterialImages = await uploadDesignImages(materialImageFiles);
//     uploadedInteriorImages = await uploadDesignImages(interiorImageFiles);

//     const finalMaterialImages = [...keptMaterial, ...uploadedMaterialImages];
//     if (finalMaterialImages.length === 0) {
//       throw new Error("At least one material image is required");
//     }

//     if (toRemoveMaterial.length > 0 || uploadedMaterialImages.length > 0) {
//       updateData.materialImages = finalMaterialImages;
//     }

//     if (toRemoveInterior.length > 0 || uploadedInteriorImages.length > 0) {
//       updateData.interiorImages = [...keptInterior, ...uploadedInteriorImages];
//     }

//     const updatedDesign = await designRepo.updateDesignRepo(id, updateData);
//     if (!updatedDesign) throw new Error("Failed to update design");

//     await deleteDesignImages(toRemoveMaterial);
//     await deleteDesignImages(toRemoveInterior);

//     return updatedDesign;
//   } catch (error) {
//     await deleteDesignImages(uploadedMaterialImages);
//     await deleteDesignImages(uploadedInteriorImages);
//     throw error;
//   }
// };

// export const deleteDesignService = async (id) => {
//   const existingDesign = await designRepo.getDesignByIdRepo(id);
//   if (!existingDesign) throw new Error("Design not found");

//   await designRepo.deleteDesignRepo(id);
//   await deleteDesignImages(existingDesign.materialImages);
//   await deleteDesignImages(existingDesign.interiorImages);

//   return {
//     message: "Design deleted successfully",
//     deletedDesign: existingDesign,
//   };
// };

// export const updateDesignStatusService = async (id, status) => {
//   const existingDesign = await designRepo.getDesignByIdRepo(id);
//   if (!existingDesign) throw new Error("Design not found");

//   if (!["Draft", "Published"].includes(status)) {
//     throw new Error("Status must be Draft or Published");
//   }

//   return await designRepo.updateDesignStatusRepo(id, status);
// };










import * as designRepo from "../repositories/designRepo.js";
import * as collectionRepo from "../repositories/collectionRepo.js";
import {
  uploadToCloudinary,
  deleteFromCloudinary,
} from "../utils/cloudinaryUtil.js";
import { paginationHelper } from "../utils/paginationHelper.js";

const COMMON_KEYS = ["featureHighlights", "status", "catalogueVisibility", "isNewArrival"];

const pickCommon = (data) =>
  Object.fromEntries(COMMON_KEYS.filter((k) => data[k] !== undefined).map((k) => [k, data[k]]));

const buildMaterials = async (materials = [], common, files, existing = []) => {
  if (!materials.length) throw new Error("At least one material is required");
  const oldById = new Map(existing.map((m) => [String(m._id), m]));
  const filesFor = (name) => files.filter((f) => f.fieldname === name);

  for (const [i, m] of materials.entries()) {
    if (!m.designName?.trim()) throw new Error(`Material ${i + 1}: title is required`);
    if (m.id && !oldById.has(String(m.id))) throw new Error(`Material ${i + 1}: not found`);
    if (!m.id && !filesFor(`material_${i}`).length)
      throw new Error(`Material ${i + 1}: image is required`);
    await validateDesignReferences(m);
  }

  const uploaded = [];
  const toDelete = [];
  const result = [];

  try {
    for (const [i, m] of materials.entries()) {
      const old = m.id ? oldById.get(String(m.id)) : null;

      const [newImage] = await uploadDesignImages(filesFor(`material_${i}`).slice(0, 1));
      if (newImage) uploaded.push(newImage);
      const newInterior = await uploadDesignImages(filesFor(`interior_${i}`));
      uploaded.push(...newInterior);

      const removeIds = (m.removeInteriorImageIds || []).map(String);
      const oldInterior = old?.interiorImages || [];
      const isRemoved = (img) => removeIds.includes(String(img._id));
      toDelete.push(...oldInterior.filter(isRemoved));
      if (old && newImage) toDelete.push({ public_id: old.public_id });

      result.push({
        ...(old || {}),
        ...common,
        designName: m.designName.trim(),
        collection: m.collection || null,
        shortDescription: m.shortDescription || "",
        availableSheetSizes: m.availableSheetSizes || [],
        finishTextures: m.finishTextures || [],
        ...(newImage || {}),
        interiorImages: [...oldInterior.filter((img) => !isRemoved(img)), ...newInterior],
      });
    }
  } catch (error) {
    await deleteDesignImages(uploaded);
    throw error;
  }

  // remove panna materials-oda images
  const keptIds = new Set(materials.filter((m) => m.id).map((m) => String(m.id)));
  existing
    .filter((m) => !keptIds.has(String(m._id)))
    .forEach((m) => toDelete.push(m, ...(m.interiorImages || [])));

  return { result, uploaded, toDelete };
};

const DESIGN_FOLDER = "lami-wuds/designs";

// ==========================================
// VALIDATE DESIGN REFERENCES
// ==========================================

const validateDesignReferences = async (data) => {
  if (data.collection) {
    const collection = await collectionRepo.getCollectionByIdRepo(
      data.collection
    );

    if (!collection || collection.type !== "Collection") {
      throw new Error("Invalid series selected");
    }
  }
};

// ==========================================
// MATERIAL IMAGE HELPERS
// ==========================================

// Extract design fields from an existing material image.
// Image-specific fields are excluded.
const getMaterialDesignData = (image = {}) => {
  const data =
    typeof image.toObject === "function"
      ? image.toObject()
      : { ...image };

  delete data._id;
  delete data.url;
  delete data.public_id;
  delete data.originalFilename;
  delete data.uploadedAt;
  delete data.title;
  delete data.description;
  delete data.tag;

  return data;
};

// Build material image blocks.
// Every material image receives the complete design information.
const buildMaterialImages = (designData, uploadedImages = []) => {
  return uploadedImages.map((image) => ({
    ...designData,
    ...image,
  }));
};

// ==========================================
// DELETE CLOUDINARY IMAGES
// ==========================================

const deleteDesignImages = async (images = []) => {
  for (const image of images) {
    if (image?.public_id) {
      await deleteFromCloudinary(image.public_id).catch((error) => {
        console.error("Design image deletion failed:", error);
      });
    }
  }
};

// ==========================================
// UPLOAD IMAGES TO CLOUDINARY
// ==========================================

const uploadDesignImages = async (files = []) => {
  const uploadedImages = [];

  try {
    for (const file of files) {
      const result = await uploadToCloudinary(
        file.buffer,
        DESIGN_FOLDER
      );

      uploadedImages.push({
        url: result.url,
        public_id: result.publicId,
        originalFilename: file.originalname,
      });
    }

    return uploadedImages;
  } catch (error) {
    await deleteDesignImages(uploadedImages);
    throw error;
  }
};

// ==========================================
// CREATE SINGLE DESIGN
// ==========================================

export const createDesignService = async (data, files = []) => {
  const { result, uploaded } = await buildMaterials(data.materials, pickCommon(data), files);
  try {
    return await designRepo.createDesignRepo({ materialImages: result });
  } catch (error) {
    await deleteDesignImages(uploaded);
    throw error;
  }
};

// ==========================================
// CREATE BULK DESIGNS
// ==========================================

export const createBulkDesignsService = async (designItems = []) => {
  if (!Array.isArray(designItems) || designItems.length === 0) {
    throw new Error("At least one design is required");
  }

  const uploadedImages = [];
  const designsToCreate = [];

  try {
    // ======================================
    // VALIDATE ALL DESIGNS BEFORE UPLOADING
    // ======================================

    for (const item of designItems) {
      if (
        !item ||
        !item.data ||
        typeof item.data !== "object" ||
        Array.isArray(item.data)
      ) {
        throw new Error("Invalid design details provided");
      }

      if (
        typeof item.data.designName !== "string" ||
        !item.data.designName.trim()
      ) {
        throw new Error("Design name is required for every design");
      }

      if (
        !Array.isArray(item.materialImageFiles) ||
        item.materialImageFiles.length === 0
      ) {
        throw new Error(
          `At least one material image is required for design: ${item.data.designName}`
        );
      }

      await validateDesignReferences(item.data);
    }

    // ======================================
    // UPLOAD IMAGES FOR EACH DESIGN
    // ======================================

    for (const item of designItems) {
      const {
        data,
        materialImageFiles = [],
        interiorImageFiles = [],
      } = item;

      const designData = {
        ...data,
        designName: data.designName.trim(),
      };

      // Upload material images for this design
      const uploadedMaterialImages = await uploadDesignImages(
        materialImageFiles
      );

      uploadedImages.push(...uploadedMaterialImages);

      // Upload interior images for this design
      const uploadedInteriorImages = await uploadDesignImages(
        interiorImageFiles
      );

      uploadedImages.push(...uploadedInteriorImages);

      // Every material image gets the complete design fields
      const materialImages = buildMaterialImages(
        designData,
        uploadedMaterialImages
      );

      // Each bulk item creates one independent Design document
      designsToCreate.push({
        materialImages,
        interiorImages: uploadedInteriorImages,
      });
    }

    // ======================================
    // CREATE SEPARATE DESIGN DOCUMENTS
    // ======================================

    const createdDesigns = await designRepo.createBulkDesignsRepo(
      designsToCreate
    );

    return {
      message: "Bulk designs created successfully",
      totalCreated: createdDesigns.length,
      designs: createdDesigns,
    };
  } catch (error) {
    // Clean up uploaded Cloudinary images if creation fails
    await deleteDesignImages(uploadedImages);

    throw error;
  }
};

// ==========================================
// GET ALL DESIGNS
// ==========================================

export const getAllDesignsService = async (query) => {
  const filter = {};
  const materialFilter = {};

  if (query.collection) {
    materialFilter.collection = query.collection;
  }

  if (query.status) {
    materialFilter.status = query.status;
  }

  if (query.catalogueVisibility !== undefined) {
    materialFilter.catalogueVisibility =
      query.catalogueVisibility === "true";
  }

  if (query.isNewArrival !== undefined) {
    materialFilter.isNewArrival =
      query.isNewArrival === "true";
  }

  if (query.search) {
    materialFilter.designName = {
      $regex: query.search,
      $options: "i",
    };
  }

  // All design-level filters must match the same material image
  if (Object.keys(materialFilter).length > 0) {
    filter.materialImages = {
      $elemMatch: materialFilter,
    };
  }

  const { page, limit, skip, paginate } = paginationHelper(query);

  const [designs, total] = await Promise.all([
    designRepo.getAllDesignsRepo(filter, skip, limit, paginate),
    designRepo.countDesignsRepo(filter),
  ]);

  // Get available collections
  const collections = await collectionRepo.getAllCollectionsRepo(
    { type: "Collection" },
    0,
    0,
    false
  );

  // ======================================
  // DASHBOARD SUMMARY
  // ======================================

  const [totalDesigns, collectionCounts, newArrivals] =
    await Promise.all([
      // Total number of design documents
      designRepo.countDesignsRepo({}),

      // Collection-wise design count
      Promise.all(
        collections.map(async (collection) => {
          const count = await designRepo.countDesignsRepo({
            materialImages: {
              $elemMatch: {
                collection: collection._id,
              },
            },
          });

          return {
            collectionId: collection._id,
            collectionName: collection.collectionName,
            count,
          };
        })
      ),

      // Count design documents having at least one new-arrival image
      designRepo.countDesignsRepo({
        materialImages: {
          $elemMatch: {
            isNewArrival: true,
          },
        },
      }),
    ]);

  return {
    summary: {
      totalDesigns,
      collections: collectionCounts,
      newArrivals,
    },

    designs,

    pagination: {
      total,
      page: paginate ? page : 1,
      limit: paginate ? limit : total,
      totalPages: paginate ? Math.ceil(total / limit) : 1,
    },
  };
};

// ==========================================
// GET DESIGN BY ID
// ==========================================

export const getDesignByIdService = async (id) => {
  const design = await designRepo.getDesignByIdRepo(id);

  if (!design) {
    throw new Error("Design not found");
  }

  return design;
};

// ==========================================
// UPDATE DESIGN
// ==========================================

export const updateDesignService = async (id, data, files = []) => {
  const doc = await designRepo.getDesignByIdRepo(id);
  if (!doc) throw new Error("Design not found");

  const { materialImages: existing, interiorImages: legacy = [] } = doc.toObject();
  // pazhaya interior images-a first material-ku move pannrom
  if (existing[0]) existing[0].interiorImages = [...(existing[0].interiorImages || []), ...legacy];

  const { result, uploaded, toDelete } = await buildMaterials(
    data.materials, pickCommon(data), files, existing
  );
  try {
    const updated = await designRepo.updateDesignRepo(id, {
      materialImages: result,
      interiorImages: [],
    });
    if (!updated) throw new Error("Failed to update design");
    await deleteDesignImages(toDelete);
    return updated;
  } catch (error) {
    await deleteDesignImages(uploaded);
    throw error;
  }
};

// ==========================================
// DELETE DESIGN
// ==========================================

export const deleteDesignService = async (id) => {
  const existingDesign = await designRepo.getDesignByIdRepo(id);

  if (!existingDesign) {
    throw new Error("Design not found");
  }

  await designRepo.deleteDesignRepo(id);

  // Delete all material images
  await deleteDesignImages(existingDesign.materialImages);

  // Delete all interior images
  await deleteDesignImages(existingDesign.interiorImages);

  await deleteDesignImages(existingDesign.materialImages.flatMap((m) => m.interiorImages || []));

  return {
    message: "Design deleted successfully",
    deletedDesign: existingDesign,
  };
};

// ==========================================
// UPDATE DESIGN STATUS
// ==========================================

export const updateDesignStatusService = async (id, status) => {
  const existingDesign = await designRepo.getDesignByIdRepo(id);

  if (!existingDesign) {
    throw new Error("Design not found");
  }

  if (!["Draft", "Published"].includes(status)) {
    throw new Error("Status must be Draft or Published");
  }

  return await designRepo.updateDesignStatusRepo(id, status);
};
