
import * as galleryService from "../services/galleryService.js";

// Helper: Parse array fields from form-data
const parseArrayField = (value) => {
  if (value === undefined || value === null || value === "") {
    return undefined;
  }

  if (Array.isArray(value)) {
    return value;
  }

  try {
    const parsed = JSON.parse(value);

    if (Array.isArray(parsed)) {
      return parsed;
    }
  } catch (error) {
    // Treat a normal string as a single array value
  }

  return [value];
};

// Helper: Prepare Gallery Data
const prepareGalleryData = (body) => {
  const data = { ...body };

  if (data.categories !== undefined) {
    data.categories = parseArrayField(data.categories);
  }

  if (data.status !== undefined) {
    data.status = data.status.trim();
  }

    if (data.removeImageIds !== undefined) {
    data.removeImageIds = parseArrayField(data.removeImageIds);
  }

  // Images are handled separately through Multer
  delete data.images;

  return data;
};

// 1. Create Gallery
export const createGalleryController = async (req, res) => {
  try {
    const data = prepareGalleryData(req.body);

    const imageFiles = req.files || [];

    const gallery = await galleryService.createGalleryService(
      data,
      imageFiles
    );

    return res.status(201).json({
      success: true,
      message: "Gallery created successfully",
      data: gallery,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// 2. Get All Galleries
export const getAllGalleriesController = async (req, res) => {
  try {
    const result = await galleryService.getAllGalleriesService(
      req.query
    );

    return res.status(200).json({
      success: true,
      message: "Galleries retrieved successfully",
      data: result,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// 3. Get Gallery By ID
export const getGalleryByIdController = async (req, res) => {
  try {
    const gallery = await galleryService.getGalleryByIdService(
      req.params.id
    );

    return res.status(200).json({
      success: true,
      message: "Gallery retrieved successfully",
      data: gallery,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};





// 6. Update Gallery
export const updateGalleryController = async (req, res) => {
  try {
    const data = prepareGalleryData(req.body);

    const imageFiles = req.files || [];

    const gallery = await galleryService.updateGalleryService(
      req.params.id,
      data,
      imageFiles
    );

    return res.status(200).json({
      success: true,
      message: "Gallery updated successfully",
      data: gallery,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// 7. Update Gallery Status
export const updateGalleryStatusController = async (req, res) => {
  try {
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({
        success: false,
        message: "Status is required",
      });
    }

    const updatedGallery =
      await galleryService.updateGalleryStatusService(
        req.params.id,
        status.trim()
      );

    return res.status(200).json({
      success: true,
      message: "Gallery status updated successfully",
      data: updatedGallery,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// 8. Delete Gallery
export const deleteGalleryController = async (req, res) => {
  try {
    const result = await galleryService.deleteGalleryService(
      req.params.id
    );

    return res.status(200).json({
      success: true,
      message: result.message,
      data: result.deletedGallery,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
