
import express from "express";
import * as enquiryController from "../controllers/enquiryController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

// Create enquiry
router.post("/create", enquiryController.createEnquiryController);

// Get all enquiries with summary and pagination
router.get("/view-all",verifyToken,enquiryController.getAllEnquiriesController);

// Get enquiry by ID
router.get("/view-one/:id",verifyToken, enquiryController.getEnquiryByIdController);

// Update enquiry
router.put("/update/:id",verifyToken, enquiryController.updateEnquiryController);

// Update enquiry status
router.patch("/status/:id",verifyToken,enquiryController.updateEnquiryStatusController);

// Delete enquiry
router.delete("/delete/:id",verifyToken, enquiryController.deleteEnquiryController);


router.post("/notes/:id", verifyToken, enquiryController.addInternalNoteController);
router.delete("/notes/:id/:noteId", verifyToken, enquiryController.deleteInternalNoteController);

export default router;


