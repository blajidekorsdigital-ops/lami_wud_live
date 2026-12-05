import * as designRepo from "../repositories/designRepo.js";
import * as collectionRepo from "../repositories/collectionRepo.js";
import { uploadToCloudinary, deleteFromCloudinary } from "../utils/cloudinaryUtil.js";
import { paginationHelper } from "../utils/paginationHelper.js";

const DESIGN_FOLDER = "lami-wuds/designs";

const validateDesignReferences = async (data) => {
  if (data.collection) {
    const collection = await collectionRepo.getCollectionByIdRepo(data.collection);
    if (!collection || collection.type !== "Collection") {
      throw new Error("Invalid series selected");
    }
  }
};

const deleteDesignImages = async (images = []) => {
  for (const image of images) {
    if (image.public_id) {
      await deleteFromCloudinary(image.public_id).catch((error) => {
        console.error("Design image deletion failed:", error);
      });
    }
  }
};

const uploadDesignImages = async (files = []) => {
  const uploadedImages = [];
  try {
    for (const file of files) {
      const result = await uploadToCloudinary(file.buffer, DESIGN_FOLDER);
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

export const createDesignService = async (
  data,
  materialImageFiles = [],
  interiorImageFiles = []
) => {
  if (!data.designName?.trim()) {
    throw new Error("Design name is required");
  }

  await validateDesignReferences(data);

  let uploadedMaterialImages = [];
  let uploadedInteriorImages = [];

  try {
    uploadedMaterialImages = await uploadDesignImages(materialImageFiles);
    uploadedInteriorImages = await uploadDesignImages(interiorImageFiles);

    return await designRepo.createDesignRepo({
      ...data,
      designName: data.designName.trim(),
      materialImages: uploadedMaterialImages,
      interiorImages: uploadedInteriorImages,
    });
  } catch (error) {
    await deleteDesignImages(uploadedMaterialImages);
    await deleteDesignImages(uploadedInteriorImages);
    throw error;
  }
};

export const getAllDesignsService = async (query) => {
  const filter = {};

  if (query.collection) filter.collection = query.collection;
  if (query.status) filter.status = query.status;

  if (query.catalogueVisibility !== undefined) {
    filter.catalogueVisibility = query.catalogueVisibility === "true";
  }

  if (query.isNewArrival !== undefined) {
    filter.isNewArrival = query.isNewArrival === "true";
  }

  if (query.search) {
    filter.designName = { $regex: query.search, $options: "i" };
  }

  const { page, limit, skip, paginate } = paginationHelper(query);

  const [designs, total] = await Promise.all([
    designRepo.getAllDesignsRepo(filter, skip, limit, paginate),
    designRepo.countDesignsRepo(filter),
  ]);

  const collections = await collectionRepo.getAllCollectionsRepo(
    { type: "Collection" },
    0,
    0,
    false
  );

  const [totalDesigns, collectionCounts, newArrivals] = await Promise.all([
    designRepo.countDesignsRepo({}),
    Promise.all(
      collections.map(async (collection) => {
        const count = await designRepo.countDesignsRepo({
          collection: collection._id,
        });
        return {
          collectionId: collection._id,
          collectionName: collection.collectionName,
          count,
        };
      })
    ),
    designRepo.countDesignsRepo({ isNewArrival: true }),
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

export const getDesignByIdService = async (id) => {
  const design = await designRepo.getDesignByIdRepo(id);
  if (!design) throw new Error("Design not found");
  return design;
};

export const updateDesignService = async (
  id,
  data,
  materialImageFiles = [],
  interiorImageFiles = []
) => {
  const existingDesign = await designRepo.getDesignByIdRepo(id);
  if (!existingDesign) throw new Error("Design not found");

  const updateData = { ...data };
  if (updateData.designName) {
    updateData.designName = updateData.designName.trim();
  }

  await validateDesignReferences(updateData);

  delete updateData.materialImages;
  delete updateData.interiorImages;

  const removeMaterialIds = (updateData.removeMaterialImageIds || []).map(String);
  const removeInteriorIds = (updateData.removeInteriorImageIds || []).map(String);
  delete updateData.removeMaterialImageIds;
  delete updateData.removeInteriorImageIds;

  const toRemoveMaterial = (existingDesign.materialImages || []).filter((img) =>
    removeMaterialIds.includes(String(img._id))
  );
  const keptMaterial = (existingDesign.materialImages || []).filter(
    (img) => !removeMaterialIds.includes(String(img._id))
  );

  const toRemoveInterior = (existingDesign.interiorImages || []).filter((img) =>
    removeInteriorIds.includes(String(img._id))
  );
  const keptInterior = (existingDesign.interiorImages || []).filter(
    (img) => !removeInteriorIds.includes(String(img._id))
  );

  let uploadedMaterialImages = [];
  let uploadedInteriorImages = [];

  try {
    uploadedMaterialImages = await uploadDesignImages(materialImageFiles);
    uploadedInteriorImages = await uploadDesignImages(interiorImageFiles);

    const finalMaterialImages = [...keptMaterial, ...uploadedMaterialImages];
    if (finalMaterialImages.length === 0) {
      throw new Error("At least one material image is required");
    }

    if (toRemoveMaterial.length > 0 || uploadedMaterialImages.length > 0) {
      updateData.materialImages = finalMaterialImages;
    }

    if (toRemoveInterior.length > 0 || uploadedInteriorImages.length > 0) {
      updateData.interiorImages = [...keptInterior, ...uploadedInteriorImages];
    }

    const updatedDesign = await designRepo.updateDesignRepo(id, updateData);
    if (!updatedDesign) throw new Error("Failed to update design");

    await deleteDesignImages(toRemoveMaterial);
    await deleteDesignImages(toRemoveInterior);

    return updatedDesign;
  } catch (error) {
    await deleteDesignImages(uploadedMaterialImages);
    await deleteDesignImages(uploadedInteriorImages);
    throw error;
  }
};

export const deleteDesignService = async (id) => {
  const existingDesign = await designRepo.getDesignByIdRepo(id);
  if (!existingDesign) throw new Error("Design not found");

  await designRepo.deleteDesignRepo(id);
  await deleteDesignImages(existingDesign.materialImages);
  await deleteDesignImages(existingDesign.interiorImages);

  return {
    message: "Design deleted successfully",
    deletedDesign: existingDesign,
  };
};

export const updateDesignStatusService = async (id, status) => {
  const existingDesign = await designRepo.getDesignByIdRepo(id);
  if (!existingDesign) throw new Error("Design not found");

  if (!["Draft", "Published"].includes(status)) {
    throw new Error("Status must be Draft or Published");
  }

  return await designRepo.updateDesignStatusRepo(id, status);
};