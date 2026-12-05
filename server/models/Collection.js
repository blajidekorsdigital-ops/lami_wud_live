import mongoose from "mongoose";

const collectionImageSchema = new mongoose.Schema(
  {
    url: { type: String, required: true, trim: true },
    public_id: { type: String, required: true, trim: true },
    originalFilename: { type: String, required: true, trim: true },
    uploadedAt: { type: Date, default: Date.now },
  },
  { _id: true }
);

const collectionSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["Collection"],
      default: "Collection",
      required: true,
    },
    collectionName: {
      type: String,
      required: [true, "Series name is required"],
      trim: true,
    },
    shortDescription: {
      type: String,
      trim: true,
      default: "",
    },
    coverImage: {
      type: collectionImageSchema,
      default: null,
    },
    status: {
      type: String,
      enum: ["Published", "Draft"],
      default: "Draft",
    },
  },
  { timestamps: true }
);

const Collection = mongoose.model("Collection", collectionSchema);

export default Collection;