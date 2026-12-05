import * as collectionService from "../services/collectionService.js";

export const createCollectionController = async (req, res) => {
  try {
    const data = { ...req.body };
    const coverImageFile = req.file || null;

    const collection = await collectionService.createCollectionService(data, coverImageFile);

    return res.status(201).json({
      success: true,
      message: "Series created successfully",
      data: collection,
    });
  } catch (error) {
    console.error("Create series error:", error);
    return res.status(400).json({
      success: false,
      message: error.message || "Failed to create series",
    });
  }
};

export const getAllCollectionsController = async (req, res) => {
  try {
    const result = await collectionService.getAllCollectionsService(req.query);
    return res.status(200).json({
      success: true,
      message: "Series retrieved successfully",
      data: result,
    });
  } catch (error) {
    console.error("Get all series error:", error);
    return res.status(400).json({
      success: false,
      message: error.message || "Failed to retrieve series",
    });
  }
};

export const getCollectionByIdController = async (req, res) => {
  try {
    const collection = await collectionService.getCollectionByIdService(req.params.id);
    return res.status(200).json({
      success: true,
      message: "Series retrieved successfully",
      data: collection,
    });
  } catch (error) {
    console.error("Get series error:", error);
    return res.status(404).json({
      success: false,
      message: error.message || "Series not found",
    });
  }
};

export const updateCollectionController = async (req, res) => {
  try {
    const data = { ...req.body };
    delete data.coverImage;
    const coverImageFile = req.file || null;

    const collection = await collectionService.updateCollectionService(
      req.params.id,
      data,
      coverImageFile
    );

    return res.status(200).json({
      success: true,
      message: "Series updated successfully",
      data: collection,
    });
  } catch (error) {
    console.error("Update series error:", error);
    return res.status(400).json({
      success: false,
      message: error.message || "Failed to update series",
    });
  }
};

export const deleteCollectionController = async (req, res) => {
  try {
    const result = await collectionService.deleteCollectionService(req.params.id);
    return res.status(200).json({
      success: true,
      message: result.message,
      data: result,
    });
  } catch (error) {
    console.error("Delete series error:", error);
    return res.status(400).json({
      success: false,
      message: error.message || "Failed to delete series",
    });
  }
};