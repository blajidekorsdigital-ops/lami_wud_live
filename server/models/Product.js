import mongoose from "mongoose";

const productImageSchema = new mongoose.Schema(
  {
    url: { type: String, required: true, trim: true },
    public_id: { type: String, required: true, trim: true },
    originalFilename: { type: String, required: true, trim: true },
    uploadedAt: { type: Date, default: Date.now },
  },
  { _id: true }
);

const whatIsCardSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    desc: { type: String, trim: true, default: "" },
  },
  { _id: true }
);

const applicationImageItemSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true },
    image: { type: productImageSchema, required: true },
  },
  { _id: true }
);

const decorItemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    subtitle: { type: String, trim: true, default: "" },
    image: { type: productImageSchema, required: true },
  },
  { _id: true }
);

const productSchema = new mongoose.Schema(
  {
   category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: [true, "Category is required"],
      unique: true,
    },
    productName: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    heroTag: {
      type: String,
      trim: true,
      default: "",
    },

    // Section 1: WHAT IS ...?
    whatIsSection: {
      eyebrow: { type: String, trim: true, default: "" },
      title: { type: String, trim: true, default: "" },
      paragraphs: { type: [String], default: [] },
      cards: { type: [whatIsCardSchema], default: [] },
    },

    // Section 2: WHERE IS IT USED?
    whereUsedSection: {
      tag: { type: String, trim: true, default: "" },
      title: { type: String, trim: true, default: "" },
      description: { type: String, trim: true, default: "" },
      applicationsList: { type: [String], default: [] },
      applicationImages: { type: [applicationImageItemSchema], default: [] },
    },

    // Section 3: AVAILABLE THICKNESSES & SIZES
    specsSection: {
      thicknesses: { type: [String], default: [] },
      defaultThickness: { type: String, trim: true, default: "" },
      sizes: { type: [String], default: [] },
      defaultSize: { type: String, trim: true, default: "" },
      image: { type: productImageSchema, default: null },
    },

    // Section 4: MADE MORE BEAUTIFUL
    decorSection: {
      tag: { type: String, trim: true, default: "" },
      title: { type: String, trim: true, default: "" },
      description: { type: String, trim: true, default: "" },
      items: { type: [decorItemSchema], default: [] },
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
  },
  { timestamps: true }
);

const Product = mongoose.model("Product", productSchema);

export default Product;