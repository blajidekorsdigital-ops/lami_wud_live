
import * as enquiryRepo from "../repositories/enquiryRepo.js";
import { paginationHelper } from "../utils/paginationHelper.js";
import { notifyNewEnquiry } from "../utils/enquiryNotifier.js";

export const createEnquiryService = async (data) => {
  if (!data.fullName || !data.phoneNumber || !data.emailAddress) {
    throw new Error("Full name, phone number and email address are required");
  }

  if (data.agreeToContact !== true) {
    throw new Error("Customer consent is required");
  }

 
  const payload = {
    fullName: data.fullName,
    phoneNumber: data.phoneNumber,
    emailAddress: data.emailAddress,
    companyName: data.companyName,
    product: data.product,
    productCategory: data.productCategory,
    preferredThickness: data.preferredThickness,
    preferredColour: data.preferredColour,
    message: data.message,
    agreeToContact: data.agreeToContact,
  };

  const enquiry = await enquiryRepo.createEnquiryRepo(payload);


  notifyNewEnquiry(enquiry);

  return enquiry;
};

// --------------------------------------------------
// GET ALL ENQUIRIES WITH PAGINATION
// --------------------------------------------------


export const getAllEnquiriesService = async (query = {}) => {
  const pagination = paginationHelper(query);

  const filter = {};

  // Filter by status
  if (query.status) {
    filter.status = query.status;
  }

  // Search enquiries
  if (query.search) {
    const searchRegex = new RegExp(query.search, "i");

    filter.$or = [
      { fullName: searchRegex },
      { emailAddress: searchRegex },
      { phoneNumber: searchRegex },
      { companyName: searchRegex },
    ];
  }

  // Fetch enquiries and dashboard counts
  const [
    enquiries,
    filteredTotal,
    totalInquiries,
    newInquiries,
    contactedInquiries,
    closedInquiries,
  ] = await Promise.all([
    enquiryRepo.getAllEnquiriesRepo(filter, pagination),

    enquiryRepo.countEnquiriesRepo(filter),

    enquiryRepo.countEnquiriesRepo({}),

    enquiryRepo.countEnquiriesRepo({
      status: "New Inquiry",
    }),

    enquiryRepo.countEnquiriesRepo({
      status: "Contacted",
    }),

    enquiryRepo.countEnquiriesRepo({
      status: "Closed",
    }),
  ]);

  return {
    summary: {
      totalInquiries,
      newInquiries,
      contactedInquiries,
      closedInquiries,
    },

    enquiries,

    pagination: {
      total: filteredTotal,
      page: pagination.paginate ? pagination.page : 1,
      limit: pagination.paginate ? pagination.limit : filteredTotal,
      totalPages: pagination.paginate
        ? Math.ceil(filteredTotal / pagination.limit)
        : filteredTotal > 0 ? 1 : 0,
    },
  };
};


// --------------------------------------------------
// GET ENQUIRY BY ID
// --------------------------------------------------

export const getEnquiryByIdService = async (id) => {
  if (!id) {
    throw new Error("Enquiry ID is required");
  }

  const enquiry = await enquiryRepo.getEnquiryByIdRepo(id);

  if (!enquiry) {
    throw new Error("Enquiry not found");
  }

  return enquiry;
};

// --------------------------------------------------
// UPDATE ENQUIRY
// --------------------------------------------------

export const updateEnquiryService = async (id, data) => {
  if (!id) {
    throw new Error("Enquiry ID is required");
  }

  if (!data || Object.keys(data).length === 0) {
    throw new Error("Update data is required");
  }

  const enquiry = await enquiryRepo.updateEnquiryRepo(id, data);

  if (!enquiry) {
    throw new Error("Enquiry not found");
  }

  return enquiry;
};

// --------------------------------------------------
// UPDATE ENQUIRY STATUS
// --------------------------------------------------

export const updateEnquiryStatusService = async (id, status) => {
  if (!id) {
    throw new Error("Enquiry ID is required");
  }

  if (!status) {
    throw new Error("Enquiry status is required");
  }

  const allowedStatuses = [
    "New Inquiry",
    "Contacted",
    "In_Progress",
    "Converted",
    "Closed",
  ];

  if (!allowedStatuses.includes(status)) {
    throw new Error("Invalid enquiry status");
  }

  const enquiry = await enquiryRepo.updateEnquiryStatusRepo(id, status);

  if (!enquiry) {
    throw new Error("Enquiry not found");
  }

  return enquiry;
};

// --------------------------------------------------
// DELETE ENQUIRY
// --------------------------------------------------

export const deleteEnquiryService = async (id) => {
  if (!id) {
    throw new Error("Enquiry ID is required");
  }

  const enquiry = await enquiryRepo.deleteEnquiryRepo(id);

  if (!enquiry) {
    throw new Error("Enquiry not found");
  }

  return enquiry;
};



// --------------------------------------------------
// INTERNAL NOTES
// --------------------------------------------------

export const addInternalNoteService = async (id, text) => {
  if (!id) {
    throw new Error("Enquiry ID is required");
  }

  const cleanText = typeof text === "string" ? text.trim() : "";

  if (!cleanText) {
    throw new Error("Note text is required");
  }

  if (cleanText.length > 1000) {
    throw new Error("Note must be 1000 characters or less");
  }

  const enquiry = await enquiryRepo.addInternalNoteRepo(id, cleanText);

  if (!enquiry) {
    throw new Error("Enquiry not found");
  }

  return enquiry;
};

export const deleteInternalNoteService = async (id, noteId) => {
  if (!id || !noteId) {
    throw new Error("Enquiry ID and note ID are required");
  }

  const enquiry = await enquiryRepo.deleteInternalNoteRepo(id, noteId);

  if (!enquiry) {
    throw new Error("Note not found");
  }

  return enquiry;
};

