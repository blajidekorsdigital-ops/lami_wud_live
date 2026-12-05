import express from "express";
import * as categoryController from "../controllers/categoryController.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import { uploadCategoryImage } from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.get("/dropdown", categoryController.getCategoryDropdownController);
router.get("/view-all", categoryController.getAllCategoriesController);
router.get("/view-one/:id", categoryController.getCategoryByIdController);

router.post("/create", verifyToken, uploadCategoryImage, categoryController.createCategoryController);
router.put("/update/:id", verifyToken, uploadCategoryImage, categoryController.updateCategoryController);
router.patch("/status/:id", verifyToken, categoryController.updateCategoryStatusController);
router.delete("/delete/:id", verifyToken, categoryController.deleteCategoryController);

export default router;