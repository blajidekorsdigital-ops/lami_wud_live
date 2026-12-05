import * as productService from "../services/productService.js";

const parseJsonField = (value, fallback) => {
  if (value === undefined || value === null || value === "") return fallback;
  if (typeof value !== "string") return value;
  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
};

const prepareProductData = (body) => {
  const data = { ...body };

  if (data.whatIsSection !== undefined) {
    const parsed = parseJsonField(data.whatIsSection, {});
    data.whatIsSection = {
      eyebrow: parsed?.eyebrow?.trim?.() || "",
      title: parsed?.title?.trim?.() || "",
      paragraphs: Array.isArray(parsed?.paragraphs)
        ? parsed.paragraphs.map((p) => String(p).trim()).filter(Boolean)
        : [],
      cards: Array.isArray(parsed?.cards)
        ? parsed.cards
            .filter((c) => c && c.title?.trim())
            .map((c) => ({ title: c.title.trim(), desc: c.desc?.trim?.() || "" }))
        : [],
    };
  }

  if (data.whereUsedSection !== undefined) {
    const parsed = parseJsonField(data.whereUsedSection, {});
    data.whereUsedSection = {
      tag: parsed?.tag?.trim?.() || "",
      title: parsed?.title?.trim?.() || "",
      description: parsed?.description?.trim?.() || "",
      applicationsList: Array.isArray(parsed?.applicationsList)
        ? parsed.applicationsList.map((a) => String(a).trim()).filter(Boolean)
        : [],
    };
  }

  if (data.applicationItemsMeta !== undefined) {
    const parsed = parseJsonField(data.applicationItemsMeta, []);
    data.applicationItemsMeta = Array.isArray(parsed)
      ? parsed.map((m) => ({
          existingId: m?.existingId || null,
          label: m?.label?.trim?.() || "",
          hasNewFile: !!m?.hasNewFile,
        }))
      : [];
  }

  if (data.specsSection !== undefined) {
    const parsed = parseJsonField(data.specsSection, {});
    data.specsSection = {
      thicknesses: Array.isArray(parsed?.thicknesses)
        ? parsed.thicknesses.map((t) => String(t).trim()).filter(Boolean)
        : [],
      defaultThickness: parsed?.defaultThickness?.trim?.() || "",
      sizes: Array.isArray(parsed?.sizes)
        ? parsed.sizes.map((s) => String(s).trim()).filter(Boolean)
        : [],
      defaultSize: parsed?.defaultSize?.trim?.() || "",
    };
  }

  if (data.decorSection !== undefined) {
    const parsed = parseJsonField(data.decorSection, {});
    data.decorSection = {
      tag: parsed?.tag?.trim?.() || "",
      title: parsed?.title?.trim?.() || "",
      description: parsed?.description?.trim?.() || "",
    };
  }

  if (data.decorItemsMeta !== undefined) {
    const parsed = parseJsonField(data.decorItemsMeta, []);
    data.decorItemsMeta = Array.isArray(parsed)
      ? parsed.map((m) => ({
          existingId: m?.existingId || null,
          title: m?.title?.trim?.() || "",
          subtitle: m?.subtitle?.trim?.() || "",
          hasNewFile: !!m?.hasNewFile,
        }))
      : [];
  }

  if (data.catalogueVisibility !== undefined) {
    data.catalogueVisibility =
      data.catalogueVisibility === true || data.catalogueVisibility === "true";
  }

  if (data.removeThicknessImage !== undefined) {
    data.removeThicknessImage =
      data.removeThicknessImage === true || data.removeThicknessImage === "true";
  }

  if (data.status !== undefined) {
    data.status = data.status.trim();
  }

  return data;
};

export const createProductController = async (req, res) => {
  try {
    const data = prepareProductData(req.body);
    const product = await productService.createProductService(data, req.files || {});
    return res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: product,
    });
  } catch (error) {
    console.error("Create product error:", error);
    return res.status(400).json({
      success: false,
      message: error.message || "Failed to create product",
    });
  }
};

export const getAllProductsController = async (req, res) => {
  try {
    const result = await productService.getAllProductsService(req.query);
    return res.status(200).json({
      success: true,
      message: "Products retrieved successfully",
      data: result,
    });
  } catch (error) {
    console.error("Get all products error:", error);
    return res.status(400).json({
      success: false,
      message: error.message || "Failed to retrieve products",
    });
  }
};

export const getProductByIdController = async (req, res) => {
  try {
    const product = await productService.getProductByIdService(req.params.id);
    return res.status(200).json({
      success: true,
      message: "Product retrieved successfully",
      data: product,
    });
  } catch (error) {
    console.error("Get product error:", error);
    return res.status(404).json({
      success: false,
      message: error.message || "Product not found",
    });
  }
};

export const getProductBySlugController = async (req, res) => {
  try {
    const product = await productService.getProductBySlugService(req.params.slug);
    return res.status(200).json({
      success: true,
      message: "Product retrieved successfully",
      data: product,
    });
  } catch (error) {
    console.error("Get product by slug error:", error);
    return res.status(404).json({
      success: false,
      message: error.message || "Product not found",
    });
  }
};

export const updateProductController = async (req, res) => {
  try {
    const data = prepareProductData(req.body);
    const product = await productService.updateProductService(
      req.params.id,
      data,
      req.files || {}
    );
    return res.status(200).json({
      success: true,
      message: "Product updated successfully",
      data: product,
    });
  } catch (error) {
    console.error("Update product error:", error);
    return res.status(400).json({
      success: false,
      message: error.message || "Failed to update product",
    });
  }
};

export const updateProductStatusController = async (req, res) => {
  try {
    const { status } = req.body;
    if (!status) {
      return res.status(400).json({ success: false, message: "Status is required" });
    }

    const updated = await productService.updateProductStatusService(req.params.id, status);
    return res.status(200).json({
      success: true,
      message: "Product status updated successfully",
      data: updated,
    });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

export const deleteProductController = async (req, res) => {
  try {
    const result = await productService.deleteProductService(req.params.id);
    return res.status(200).json({
      success: true,
      message: result.message,
      data: result,
    });
  } catch (error) {
    console.error("Delete product error:", error);
    return res.status(400).json({
      success: false,
      message: error.message || "Failed to delete product",
    });
  }
};