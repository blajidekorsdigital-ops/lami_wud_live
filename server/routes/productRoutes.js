import express from "express";
import * as productController from "../controllers/productController.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import { uploadProductImages } from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.get("/view-all", productController.getAllProductsController);
router.get("/view-one/:id", productController.getProductByIdController);
router.get("/view-slug/:slug", productController.getProductBySlugController);

router.post("/create", verifyToken, uploadProductImages, productController.createProductController);
router.put("/update/:id", verifyToken, uploadProductImages, productController.updateProductController);
router.patch("/status/:id", verifyToken, productController.updateProductStatusController);
router.delete("/delete/:id", verifyToken, productController.deleteProductController);

export default router;