
import Enquiry from "../models/Enquiry.js";

// --------------------------------------------------
// CREATE ENQUIRY
// --------------------------------------------------

export const createEnquiryRepo = async (data) => {
  return await Enquiry.create(data);
};

// --------------------------------------------------
// GET ALL ENQUIRIES
// --------------------------------------------------


export const getAllEnquiriesRepo = async (filter = {}, pagination = {}) => {
  let query = Enquiry.find(filter).sort({ createdAt: -1 });

  if (pagination.paginate !== false) {
    query = query
      .skip(pagination.skip)
      .limit(pagination.limit);
  }

  return await query;
};


// --------------------------------------------------
// GET ENQUIRY BY ID
// --------------------------------------------------

export const getEnquiryByIdRepo = async (id) => {
  return await Enquiry.findById(id);
};

// --------------------------------------------------
// UPDATE ENQUIRY
// --------------------------------------------------

export const updateEnquiryRepo = async (id, updateData) => {
  return await Enquiry.findByIdAndUpdate(
    id,
    { $set: updateData },
    {
      new: true,
      runValidators: true,
    }
  );
};

// --------------------------------------------------
// UPDATE ENQUIRY STATUS
// --------------------------------------------------

export const updateEnquiryStatusRepo = async (id, status) => {
  return await Enquiry.findByIdAndUpdate(
    id,
    { $set: { status } },
    {
      new: true,
      runValidators: true,
    }
  );
};

// --------------------------------------------------
// DELETE ENQUIRY
// --------------------------------------------------

export const deleteEnquiryRepo = async (id) => {
  return await Enquiry.findByIdAndDelete(id);
};

// --------------------------------------------------
// COUNT ENQUIRIES
// --------------------------------------------------

export const countEnquiriesRepo = async (filter = {}) => {
  return await Enquiry.countDocuments(filter);
};



// --------------------------------------------------
// INTERNAL NOTES
// --------------------------------------------------


export const addInternalNoteRepo = async (id, text) => {
  return await Enquiry.findByIdAndUpdate(
    id,
    {
      $push: {
        internalNotes: { $each: [{ text }], $position: 0 },
      },
    },
    { new: true, runValidators: true }
  );
};

export const deleteInternalNoteRepo = async (id, noteId) => {
  return await Enquiry.findOneAndUpdate(
    { _id: id, "internalNotes._id": noteId },
    { $pull: { internalNotes: { _id: noteId } } },
    { new: true }
  );
};