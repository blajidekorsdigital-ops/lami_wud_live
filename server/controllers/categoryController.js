import * as categoryService from "../services/categoryService.js";

const parseJsonField = (value, fallback) => {
  if (value === undefined || value === null || value === "") return fallback;
  if (typeof value !== "string") return value;
  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
};

const prepareCategoryData = (body) => {
  const data = { ...body };

  if (data.features !== undefined) {
    const parsed = parseJsonField(data.features, []);
    data.features = Array.isArray(parsed) ? parsed : [];
  }
  if (data.bestFor !== undefined) {
    const parsed = parseJsonField(data.bestFor, []);
    data.bestFor = Array.isArray(parsed) ? parsed : [];
  }
  if (data.thicknessOptions !== undefined) {
    const parsed = parseJsonField(data.thicknessOptions, []);
    data.thicknessOptions = Array.isArray(parsed) ? parsed : [];
  }
  if (data.availableSizes !== undefined) {
    const parsed = parseJsonField(data.availableSizes, []);
    data.availableSizes = Array.isArray(parsed) ? parsed : [];
  }
  if (data.core !== undefined) {
    const parsed = parseJsonField(data.core, { name: "", color: "#C8A97E" });
    data.core = {
      name: parsed?.name?.trim?.() || "",
      color: parsed?.color?.trim?.() || "#C8A97E",
    };
  }
  if (data.colors !== undefined) {
    const parsed = parseJsonField(data.colors, []);
    data.colors = Array.isArray(parsed)
      ? parsed
          .filter((c) => c && c.hex)
          .map((c) => ({
            name: c.name?.trim?.() || "",
            hex: c.hex.trim(),
          }))
      : [];
  }
  if (data.removeImage !== undefined) {
    data.removeImage = data.removeImage === true || data.removeImage === "true";
  }
  if (data.status !== undefined) {
    data.status = data.status.trim();
  }

  delete data.image;
  return data;
};

export const createCategoryController = async (req, res) => {
  try {
    const data = prepareCategoryData(req.body);
    const category = await categoryService.createCategoryService(data, req.file || null);

    return res.status(201).json({
      success: true,
      message: "Category created successfully",
      data: category,
    });
  } catch (error) {
    console.error("Create category error:", error);
    return res.status(400).json({
      success: false,
      message: error.message || "Failed to create category",
    });
  }
};

export const getAllCategoriesController = async (req, res) => {
  try {
    const result = await categoryService.getAllCategoriesService(req.query);
    return res.status(200).json({
      success: true,
      message: "Categories retrieved successfully",
      data: result,
    });
  } catch (error) {
    console.error("Get all categories error:", error);
    return res.status(400).json({
      success: false,
      message: error.message || "Failed to retrieve categories",
    });
  }
};

export const getCategoryDropdownController = async (req, res) => {
  try {
    const categories = await categoryService.getCategoryDropdownService(req.query);
    return res.status(200).json({
      success: true,
      message: "Category dropdown retrieved successfully",
      data: categories,
    });
  } catch (error) {
    console.error("Get category dropdown error:", error);
    return res.status(400).json({
      success: false,
      message: error.message || "Failed to retrieve category dropdown",
    });
  }
};

export const getCategoryByIdController = async (req, res) => {
  try {
    const category = await categoryService.getCategoryByIdService(req.params.id);
    return res.status(200).json({
      success: true,
      message: "Category retrieved successfully",
      data: category,
    });
  } catch (error) {
    console.error("Get category error:", error);
    return res.status(404).json({
      success: false,
      message: error.message || "Category not found",
    });
  }
};

export const updateCategoryController = async (req, res) => {
  try {
    const data = prepareCategoryData(req.body);
    const category = await categoryService.updateCategoryService(
      req.params.id,
      data,
      req.file || null
    );

    return res.status(200).json({
      success: true,
      message: "Category updated successfully",
      data: category,
    });
  } catch (error) {
    console.error("Update category error:", error);
    return res.status(400).json({
      success: false,
      message: error.message || "Failed to update category",
    });
  }
};

export const updateCategoryStatusController = async (req, res) => {
  try {
    const { status } = req.body;
    if (!status) {
      return res.status(400).json({ success: false, message: "Status is required" });
    }

    const updated = await categoryService.updateCategoryStatusService(req.params.id, status);
    return res.status(200).json({
      success: true,
      message: "Category status updated successfully",
      data: updated,
    });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

export const deleteCategoryController = async (req, res) => {
  try {
    const result = await categoryService.deleteCategoryService(req.params.id);
    return res.status(200).json({
      success: true,
      message: result.message,
      data: result,
    });
  } catch (error) {
    console.error("Delete category error:", error);
    return res.status(400).json({
      success: false,
      message: error.message || "Failed to delete category",
    });
  }
};