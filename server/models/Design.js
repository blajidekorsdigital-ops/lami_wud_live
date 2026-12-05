import mongoose from "mongoose";

const designImageSchema = new mongoose.Schema(
  {
    url: { type: String, required: true, trim: true },
    public_id: { type: String, required: true, trim: true },
    originalFilename: { type: String, required: true, trim: true },
    uploadedAt: { type: Date, default: Date.now },
  },
  { _id: true }
);

const designSchema = new mongoose.Schema(
  {
    designName: {
      type: String,
      required: [true, "Design name is required"],
      trim: true,
    },
    collection: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Collection",
      default: null,
    },
    shortDescription: {
      type: String,
      trim: true,
      default: "",
    },
    materialImages: {
      type: [designImageSchema],
      default: [],
    },
    interiorImages: {
      type: [designImageSchema],
      default: [],
    },
    availableSheetSizes: {
      type: [String],
      default: [],
    },
    finishTextures: {
      type: [String],
      default: [],
    },
    featureHighlights: {
      type: [String],
      default: [],
    },
    status: {
      type: String,
      enum: ["Draft", "Published"],
      default: "Draft",
    },
    catalogueVisibility: {
      type: Boolean,
      default: true,
    },
    isNewArrival: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

const Design = mongoose.model("Design", designSchema);

export default Design;