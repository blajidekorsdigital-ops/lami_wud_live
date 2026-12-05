import express from "express";
import { verifyToken } from "../middleware/authMiddleware.js";
import * as notificationController from "../controllers/notificationController.js";

const router = express.Router();


router.use(verifyToken);

// Get latest notifications
router.get("/", notificationController.getNotificationsController);


router.patch("/read-all", notificationController.markAllReadController);

// Mark one as read
router.patch("/read/:id", notificationController.markReadController);

// Clear all
router.delete("/clear", notificationController.clearAllController);

export default router;