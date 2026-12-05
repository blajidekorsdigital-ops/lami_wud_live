import express from "express";
import * as designController from "../controllers/designController.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import { uploadDesignImages } from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.post("/create", verifyToken, uploadDesignImages, designController.createDesignController);
router.put("/update/:id", verifyToken, uploadDesignImages, designController.updateDesignController);
router.get("/view-all", designController.getAllDesignsController);
router.get("/view-one/:id", designController.getDesignByIdController);
router.patch("/status/:id", verifyToken, designController.updateDesignStatusController);
router.delete("/delete/:id", verifyToken, designController.deleteDesignController);

export default router;