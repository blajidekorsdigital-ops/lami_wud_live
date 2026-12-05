import mongoose from "mongoose";

// Reusable Gallery Image Schema
const galleryImageSchema = new mongoose.Schema(
  {
    url: {
      type: String,
      required: true,
      trim: true,
    },
    public_id: {
      type: String,
      required: true,
      trim: true,
    },
    originalFilename: {
      type: String,
      required: true,
      trim: true,
    },
    uploadedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: true }
);

// Gallery Schema
const gallerySchema = new mongoose.Schema(
  {
    // 1. Image Title
    imageTitle: {
      type: String,
      required: [true, "Image title is required"],
      trim: true,
    },

    // 2. Categories (Multiple Category refs)
    categories: {
      type: [
        {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Category",
        },
      ],
      required: [true, "At least one category is required"],
      default: [],
      validate: {
        validator: function (values) {
          return Array.isArray(values) && values.length > 0;
        },
        message: "At least one category is required",
      },
    },

    // 3. Gallery Images
    images: {
      type: [galleryImageSchema],
      default: [],
      validate: {
        validator: function (images) {
          return images.length > 0;
        },
        message: "At least one gallery image is required",
      },
    },

    // 4. Publishing Status
    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active",
    },
  },
  {
    timestamps: true,
  }
);

const Gallery = mongoose.model("Gallery", gallerySchema);

export default Gallery;