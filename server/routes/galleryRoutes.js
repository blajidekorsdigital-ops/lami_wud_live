
import express from "express";
import * as galleryController from "../controllers/galleryController.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import { uploadGalleryImages } from "../middleware/uploadMiddleware.js";

const router = express.Router();



// Create gallery
router.post(
  "/create",
  verifyToken,
  uploadGalleryImages,
  galleryController.createGalleryController
);

// Update gallery
router.put(
  "/update/:id",
  verifyToken,
  uploadGalleryImages,
  galleryController.updateGalleryController
);


// Get all galleries
router.get(
  "/view-all",
  galleryController.getAllGalleriesController
);





// Get gallery by ID
router.get(
  "/view-one/:id",
  galleryController.getGalleryByIdController
);



// Update gallery status
router.patch(
  "/status/:id",
  verifyToken,
  galleryController.updateGalleryStatusController
);

// Delete gallery
router.delete(
  "/delete/:id",
  verifyToken,
  galleryController.deleteGalleryController
);

export default router;
