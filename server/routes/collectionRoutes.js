import express from "express";
import * as collectionController from "../controllers/collectionController.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import { uploadCollectionImage } from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.post(
  "/create",
  verifyToken,
  uploadCollectionImage,
  collectionController.createCollectionController
);

router.put(
  "/update/:id",
  verifyToken,
  uploadCollectionImage,
  collectionController.updateCollectionController
);

router.get("/view-all", collectionController.getAllCollectionsController);
router.get("/view-one/:id", collectionController.getCollectionByIdController);

router.delete(
  "/delete/:id",
  verifyToken,
  collectionController.deleteCollectionController
);

export default router;