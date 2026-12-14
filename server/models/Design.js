// import mongoose from "mongoose";

// const designImageSchema = new mongoose.Schema(
//   {
//     url: { type: String, required: true, trim: true },
//     public_id: { type: String, required: true, trim: true },
//     originalFilename: { type: String, required: true, trim: true },
//     uploadedAt: { type: Date, default: Date.now },
//   },
//   { _id: true }
// );

// const designSchema = new mongoose.Schema(
//   {
//     designName: {
//       type: String,
//       required: [true, "Design name is required"],
//       trim: true,
//     },
//     collection: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Collection",
//       default: null,
//     },
//     shortDescription: {
//       type: String,
//       trim: true,
//       default: "",
//     },
//     materialImages: {
//       type: [designImageSchema],
//       default: [],
//     },
//     interiorImages: {
//       type: [designImageSchema],
//       default: [],
//     },
//     availableSheetSizes: {
//       type: [String],
//       default: [],
//     },
//     finishTextures: {
//       type: [String],
//       default: [],
//     },
//     featureHighlights: {
//       type: [String],
//       default: [],
//     },
//     status: {
//       type: String,
//       enum: ["Draft", "Published"],
//       default: "Draft",
//     },
//     catalogueVisibility: {
//       type: Boolean,
//       default: true,
//     },
//     isNewArrival: {
//       type: Boolean,
//       default: false,
//     },
//   },
//   { timestamps: true }
// );

// const Design = mongoose.model("Design", designSchema);

// export default Design;

import mongoose from "mongoose";

// Interior image schema remains unchanged
const designImageSchema = new mongoose.Schema(
  {
    url: { type: String, required: true, trim: true },
    public_id: { type: String, required: true, trim: true },
    originalFilename: { type: String, required: true, trim: true },
    uploadedAt: { type: Date, default: Date.now },
  },
  { _id: true },
);

// Complete design information for each material image
const materialImageSchema = new mongoose.Schema(
  {
    // Design fields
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

    // Material image fields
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
    title: {
      type: String,
      trim: true,
      default: "",
    },
    description: {
      type: String,
      trim: true,
      default: "",
    },
    tag: {
      type: String,
      trim: true,
      default: "",
    },
    uploadedAt: {
      type: Date,
      default: Date.now,
    },

    // NEW: ovvoru material-oda interior images
    interiorImages: {
      type: [designImageSchema],
      default: [],
    },
  },
  { _id: true },
);

const designSchema = new mongoose.Schema(
  {
    materialImages: {
      type: [materialImageSchema],
      default: [],
    },
    interiorImages: {
      type: [designImageSchema],
      default: [],
    },
  },
  { timestamps: true },
);

const Design = mongoose.model("Design", designSchema);

export default Design;
