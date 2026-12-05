import * as designService from "../services/designService.js";

const parseArrayField = (value) => {
  if (value === undefined || value === null || value === "") return [];
  if (Array.isArray(value)) return value;
  try {
    const parsed = JSON.parse(value);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Treat single string as array item
  }
  return [value];
};

const parseBooleanField = (value) => {
  if (value === undefined || value === null || value === "") return undefined;
  return value === true || value === "true";
};

const prepareDesignData = (body) => {
  const data = { ...body };

  if (data.availableSheetSizes !== undefined) {
    data.availableSheetSizes = parseArrayField(data.availableSheetSizes);
  }
  if (data.finishTextures !== undefined) {
    data.finishTextures = parseArrayField(data.finishTextures);
  }
  if (data.featureHighlights !== undefined) {
    data.featureHighlights = parseArrayField(data.featureHighlights);
  }
  if (data.catalogueVisibility !== undefined) {
    data.catalogueVisibility = parseBooleanField(data.catalogueVisibility);
  }
  if (data.isNewArrival !== undefined) {
    data.isNewArrival = parseBooleanField(data.isNewArrival);
  }
  if (data.status !== undefined) {
    data.status = data.status.trim();
  }
  if (data.removeMaterialImageIds !== undefined) {
    data.removeMaterialImageIds = parseArrayField(data.removeMaterialImageIds);
  }

  if (data.removeInteriorImageIds !== undefined) {
    data.removeInteriorImageIds = parseArrayField(data.removeInteriorImageIds);
  }
  if (!data.collection) {
    delete data.collection;
  }

  delete data.skuCode;
  delete data.category;
  delete data.thicknessOptions;
  delete data.materialImages;
  delete data.interiorImages;

  return data;
};

export const createDesignController = async (req, res) => {
  try {
    const data = prepareDesignData(req.body);
    const materialImageFiles = req.files?.materialImages || [];
    const interiorImageFiles = req.files?.interiorImages || [];

    const design = await designService.createDesignService(
      data,
      materialImageFiles,
      interiorImageFiles
    );

    return res.status(201).json({
      success: true,
      message: "Design created successfully",
      data: design,
    });
  } catch (error) {
    console.error("Create design error:", error);
    return res.status(400).json({
      success: false,
      message: error.message || "Failed to create design",
    });
  }
};

export const getAllDesignsController = async (req, res) => {
  try {
    const result = await designService.getAllDesignsService(req.query);
    return res.status(200).json({
      success: true,
      message: "Designs fetched successfully",
      data: result,
    });
  } catch (error) {
    console.error("Get all designs error:", error);
    return res.status(400).json({
      success: false,
      message: error.message || "Failed to fetch designs",
    });
  }
};

export const getDesignByIdController = async (req, res) => {
  try {
    const design = await designService.getDesignByIdService(req.params.id);
    return res.status(200).json({
      success: true,
      message: "Design fetched successfully",
      data: design,
    });
  } catch (error) {
    console.error("Get design error:", error);
    return res.status(400).json({
      success: false,
      message: error.message || "Failed to fetch design",
    });
  }
};

export const updateDesignController = async (req, res) => {
  try {
    const data = prepareDesignData(req.body);
    const materialImageFiles = req.files?.materialImages || [];
    const interiorImageFiles = req.files?.interiorImages || [];

    const design = await designService.updateDesignService(
      req.params.id,
      data,
      materialImageFiles,
      interiorImageFiles
    );

    return res.status(200).json({
      success: true,
      message: "Design updated successfully",
      data: design,
    });
  } catch (error) {
    console.error("Update design error:", error);
    return res.status(400).json({
      success: false,
      message: error.message || "Failed to update design",
    });
  }
};

export const deleteDesignController = async (req, res) => {
  try {
    const result = await designService.deleteDesignService(req.params.id);
    return res.status(200).json({
      success: true,
      message: result.message,
      data: result,
    });
  } catch (error) {
    console.error("Delete design error:", error);
    return res.status(400).json({
      success: false,
      message: error.message || "Failed to delete design",
    });
  }
};

export const updateDesignStatusController = async (req, res) => {
  try {
    const { status } = req.body;
    if (!status) {
      return res.status(400).json({ success: false, message: "Status is required" });
    }

    const updatedDesign = await designService.updateDesignStatusService(
      req.params.id,
      status
    );

    return res.status(200).json({
      success: true,
      message: "Design status updated successfully",
      data: updatedDesign,
    });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};