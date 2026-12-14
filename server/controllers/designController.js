// import * as designService from "../services/designService.js";

// const parseArrayField = (value) => {
//   if (value === undefined || value === null || value === "") return [];
//   if (Array.isArray(value)) return value;
//   try {
//     const parsed = JSON.parse(value);
//     if (Array.isArray(parsed)) return parsed;
//   } catch {
//     // Treat single string as array item
//   }
//   return [value];
// };

// const parseBooleanField = (value) => {
//   if (value === undefined || value === null || value === "") return undefined;
//   return value === true || value === "true";
// };

// const prepareDesignData = (body) => {
//   const data = { ...body };

//   if (data.availableSheetSizes !== undefined) {
//     data.availableSheetSizes = parseArrayField(data.availableSheetSizes);
//   }
//   if (data.finishTextures !== undefined) {
//     data.finishTextures = parseArrayField(data.finishTextures);
//   }
//   if (data.featureHighlights !== undefined) {
//     data.featureHighlights = parseArrayField(data.featureHighlights);
//   }
//   if (data.catalogueVisibility !== undefined) {
//     data.catalogueVisibility = parseBooleanField(data.catalogueVisibility);
//   }
//   if (data.isNewArrival !== undefined) {
//     data.isNewArrival = parseBooleanField(data.isNewArrival);
//   }
//   if (data.status !== undefined) {
//     data.status = data.status.trim();
//   }
//   if (data.removeMaterialImageIds !== undefined) {
//     data.removeMaterialImageIds = parseArrayField(data.removeMaterialImageIds);
//   }

//   if (data.removeInteriorImageIds !== undefined) {
//     data.removeInteriorImageIds = parseArrayField(data.removeInteriorImageIds);
//   }
//   if (!data.collection) {
//     delete data.collection;
//   }

//   delete data.skuCode;
//   delete data.category;
//   delete data.thicknessOptions;
//   delete data.materialImages;
//   delete data.interiorImages;

//   return data;
// };

// export const createDesignController = async (req, res) => {
//   try {
//     const data = prepareDesignData(req.body);
//     const materialImageFiles = req.files?.materialImages || [];
//     const interiorImageFiles = req.files?.interiorImages || [];

//     const design = await designService.createDesignService(
//       data,
//       materialImageFiles,
//       interiorImageFiles
//     );

//     return res.status(201).json({
//       success: true,
//       message: "Design created successfully",
//       data: design,
//     });
//   } catch (error) {
//     console.error("Create design error:", error);
//     return res.status(400).json({
//       success: false,
//       message: error.message || "Failed to create design",
//     });
//   }
// };

// export const getAllDesignsController = async (req, res) => {
//   try {
//     const result = await designService.getAllDesignsService(req.query);
//     return res.status(200).json({
//       success: true,
//       message: "Designs fetched successfully",
//       data: result,
//     });
//   } catch (error) {
//     console.error("Get all designs error:", error);
//     return res.status(400).json({
//       success: false,
//       message: error.message || "Failed to fetch designs",
//     });
//   }
// };

// export const getDesignByIdController = async (req, res) => {
//   try {
//     const design = await designService.getDesignByIdService(req.params.id);
//     return res.status(200).json({
//       success: true,
//       message: "Design fetched successfully",
//       data: design,
//     });
//   } catch (error) {
//     console.error("Get design error:", error);
//     return res.status(400).json({
//       success: false,
//       message: error.message || "Failed to fetch design",
//     });
//   }
// };

// export const updateDesignController = async (req, res) => {
//   try {
//     const data = prepareDesignData(req.body);
//     const materialImageFiles = req.files?.materialImages || [];
//     const interiorImageFiles = req.files?.interiorImages || [];

//     const design = await designService.updateDesignService(
//       req.params.id,
//       data,
//       materialImageFiles,
//       interiorImageFiles
//     );

//     return res.status(200).json({
//       success: true,
//       message: "Design updated successfully",
//       data: design,
//     });
//   } catch (error) {
//     console.error("Update design error:", error);
//     return res.status(400).json({
//       success: false,
//       message: error.message || "Failed to update design",
//     });
//   }
// };

// export const deleteDesignController = async (req, res) => {
//   try {
//     const result = await designService.deleteDesignService(req.params.id);
//     return res.status(200).json({
//       success: true,
//       message: result.message,
//       data: result,
//     });
//   } catch (error) {
//     console.error("Delete design error:", error);
//     return res.status(400).json({
//       success: false,
//       message: error.message || "Failed to delete design",
//     });
//   }
// };

// export const updateDesignStatusController = async (req, res) => {
//   try {
//     const { status } = req.body;
//     if (!status) {
//       return res.status(400).json({ success: false, message: "Status is required" });
//     }

//     const updatedDesign = await designService.updateDesignStatusService(
//       req.params.id,
//       status
//     );

//     return res.status(200).json({
//       success: true,
//       message: "Design status updated successfully",
//       data: updatedDesign,
//     });
//   } catch (error) {
//     return res.status(400).json({ success: false, message: error.message });
//   }
// };

import * as designService from "../services/designService.js";

// ==========================================
// COMMON HELPERS
// ==========================================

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
  if (value === undefined || value === null || value === "") {
    return undefined;
  }

  return value === true || value === "true";
};

const prepareDesignData = (body) => {
  const data = { ...body };

  if (data.materials !== undefined) {
    data.materials = parseArrayField(data.materials);
  }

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
    data.status = String(data.status).trim();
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

// ==========================================
// FILE HELPERS
// ==========================================

// Normalize Multer files from upload.any() or upload.fields()
const getUploadedFiles = (files) => {
  if (!files) return [];

  if (Array.isArray(files)) {
    return files;
  }

  return Object.values(files).flat();
};

// Get single design image files
const getDesignFiles = (files, fieldName) => {
  if (!files) return [];

  if (Array.isArray(files)) {
    return files.filter((file) => file.fieldname === fieldName);
  }

  return files[fieldName] || [];
};

// Get files belonging to an individual bulk design
const getBulkDesignFiles = (files, index, imageType) => {
  const fieldNames = [
    `design_${index}_${imageType}`,
    `designs[${index}].${imageType}`,
    `designs[${index}][${imageType}]`,
  ];

  return files.filter((file) => fieldNames.includes(file.fieldname));
};

// ==========================================
// CREATE DESIGN (SINGLE + BULK)
// ==========================================

export const createDesignController = async (req, res) => {
  try {
    let designs = req.body.designs;

    // ======================================
    // BULK DESIGN CREATION
    // ======================================

    if (designs !== undefined) {
      if (typeof designs === "string") {
        try {
          designs = JSON.parse(designs);
        } catch {
          return res.status(400).json({
            success: false,
            message: "Invalid designs JSON format",
          });
        }
      }

      if (!Array.isArray(designs) || designs.length === 0) {
        return res.status(400).json({
          success: false,
          message: "Please provide at least one design",
        });
      }

      if (
        designs.some(
          (item) => !item || typeof item !== "object" || Array.isArray(item),
        )
      ) {
        return res.status(400).json({
          success: false,
          message: "Each design must be a valid object",
        });
      }

      const uploadedFiles = getUploadedFiles(req.files);

      const designItems = designs.map((item, index) => {
        const data = prepareDesignData(item);

        const materialImageFiles = getBulkDesignFiles(
          uploadedFiles,
          index,
          "materialImages",
        );

        const interiorImageFiles = getBulkDesignFiles(
          uploadedFiles,
          index,
          "interiorImages",
        );

        return {
          data,
          materialImageFiles,
          interiorImageFiles,
        };
      });

      const result = await designService.createBulkDesignsService(designItems);

      return res.status(201).json({
        success: true,
        message: "Designs created successfully",
        data: result,
      });
    }

    // ======================================
    // SINGLE DESIGN CREATION
    // ======================================

    const data = prepareDesignData(req.body);

    const materialImageFiles = getDesignFiles(req.files, "materialImages");

    const interiorImageFiles = getDesignFiles(req.files, "interiorImages");

    const design = await designService.createDesignService(data, getUploadedFiles(req.files))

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

// ==========================================
// GET ALL DESIGNS
// ==========================================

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

// ==========================================
// GET DESIGN BY ID
// ==========================================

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

// ==========================================
// UPDATE DESIGN
// ==========================================

export const updateDesignController = async (req, res) => {
  try {
    const data = prepareDesignData(req.body);

    const materialImageFiles = getDesignFiles(req.files, "materialImages");

    const interiorImageFiles = getDesignFiles(req.files, "interiorImages");

    const design = await designService.updateDesignService(req.params.id, data, getUploadedFiles(req.files))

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

// ==========================================
// DELETE DESIGN
// ==========================================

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

// ==========================================
// UPDATE DESIGN STATUS
// ==========================================

export const updateDesignStatusController = async (req, res) => {
  try {
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({
        success: false,
        message: "Status is required",
      });
    }

    const updatedDesign = await designService.updateDesignStatusService(
      req.params.id,
      status,
    );

    return res.status(200).json({
      success: true,
      message: "Design status updated successfully",
      data: updatedDesign,
    });
  } catch (error) {
    console.error("Update design status error:", error);

    return res.status(400).json({
      success: false,
      message: error.message || "Failed to update design status",
    });
  }
};
