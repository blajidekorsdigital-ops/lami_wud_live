
import * as enquiryService from "../services/enquiryService.js";

// --------------------------------------------------
// CREATE ENQUIRY
// --------------------------------------------------

export const createEnquiryController = async (req, res) => {
  try {
    const enquiry = await enquiryService.createEnquiryService(req.body);

    return res.status(201).json({
      success: true,
      message: "Enquiry submitted successfully",
      data: enquiry,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message || "Failed to submit enquiry",
    });
  }
};

// --------------------------------------------------
// GET ALL ENQUIRIES
// Includes summary counts and pagination
// --------------------------------------------------

export const getAllEnquiriesController = async (req, res) => {
  try {
    const result = await enquiryService.getAllEnquiriesService(req.query);

    return res.status(200).json({
      success: true,
      message: "Enquiries fetched successfully",
      data: result,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch enquiries",
    });
  }
};

// --------------------------------------------------
// GET ENQUIRY BY ID
// --------------------------------------------------

export const getEnquiryByIdController = async (req, res) => {
  try {
    const { id } = req.params;

    const enquiry = await enquiryService.getEnquiryByIdService(id);

    return res.status(200).json({
      success: true,
      message: "Enquiry fetched successfully",
      data: enquiry,
    });
  } catch (error) {
    return res.status(404).json({
      success: false,
      message: error.message || "Failed to fetch enquiry",
    });
  }
};

// --------------------------------------------------
// UPDATE ENQUIRY
// --------------------------------------------------

export const updateEnquiryController = async (req, res) => {
  try {
    const { id } = req.params;

    const enquiry = await enquiryService.updateEnquiryService(
      id,
      req.body
    );

    return res.status(200).json({
      success: true,
      message: "Enquiry updated successfully",
      data: enquiry,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message || "Failed to update enquiry",
    });
  }
};

// --------------------------------------------------
// UPDATE ENQUIRY STATUS
// --------------------------------------------------

export const updateEnquiryStatusController = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const enquiry = await enquiryService.updateEnquiryStatusService(
      id,
      status
    );

    return res.status(200).json({
      success: true,
      message: "Enquiry status updated successfully",
      data: enquiry,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message || "Failed to update enquiry status",
    });
  }
};

// --------------------------------------------------
// DELETE ENQUIRY
// --------------------------------------------------

export const deleteEnquiryController = async (req, res) => {
  try {
    const { id } = req.params;

    const enquiry = await enquiryService.deleteEnquiryService(id);

    return res.status(200).json({
      success: true,
      message: "Enquiry deleted successfully",
      data: enquiry,
    });
  } catch (error) {
    return res.status(404).json({
      success: false,
      message: error.message || "Failed to delete enquiry",
    });
  }
};



// --------------------------------------------------
// INTERNAL NOTES
// --------------------------------------------------

export const addInternalNoteController = async (req, res) => {
  try {
    const { id } = req.params;
    const { text } = req.body;

    const enquiry = await enquiryService.addInternalNoteService(id, text);

    return res.status(201).json({
      success: true,
      message: "Note added successfully",
      data: enquiry,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message || "Failed to add note",
    });
  }
};

export const deleteInternalNoteController = async (req, res) => {
  try {
    const { id, noteId } = req.params;

    const enquiry = await enquiryService.deleteInternalNoteService(id, noteId);

    return res.status(200).json({
      success: true,
      message: "Note deleted successfully",
      data: enquiry,
    });
  } catch (error) {
    return res.status(404).json({
      success: false,
      message: error.message || "Failed to delete note",
    });
  }
};


