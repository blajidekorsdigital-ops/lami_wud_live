
import mongoose from "mongoose";

const enquirySchema = new mongoose.Schema(
  {
    // Personal Details
    fullName: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
    },

    phoneNumber: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
    },

    emailAddress: {
      type: String,
      required: [true, "Email address is required"],
      trim: true,
      lowercase: true,
    },

    companyName: {
      type: String,
      trim: true,
      default: "",
    },

    // Product Details
    product: {
      type: String,
      trim: true,
      default: "",
    },

    productCategory: {
      type: String,
      trim: true,
      default: "",
    },

    preferredThickness: {
      type: String,
      trim: true,
      default: "",
    },

    preferredColour: {
      type: String,
      trim: true,
      default: "",
    },

    // Enquiry Message
    message: {
      type: String,
      trim: true,
      default: "",
    },

    // Customer Consent
    agreeToContact: {
      type: Boolean,
      required: [true, "Contact consent is required"],
      validate: {
        validator: function (value) {
          return value === true;
        },
        message: "Customer must agree to be contacted",
      },
    },

    
    internalNotes: [
      {
        text: { type: String, trim: true, required: true, maxlength: 1000 },
        createdAt: { type: Date, default: Date.now },
      },
    ],


    // Enquiry Management
    status: {
      type: String,
      enum: ["New Inquiry", "Contacted", "In_Progress", "Converted", "Closed"],
      default: "New Inquiry",
    },
  },
  {
    timestamps: true,
  }
);

const Enquiry = mongoose.model("Enquiry", enquirySchema);

export default Enquiry;
