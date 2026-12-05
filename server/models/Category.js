import mongoose from "mongoose";

const categoryImageSchema = new mongoose.Schema(
  {
    url: { type: String, required: true, trim: true },
    public_id: { type: String, required: true, trim: true },
    originalFilename: { type: String, required: true, trim: true },
    uploadedAt: { type: Date, default: Date.now },
  },
  { _id: true }
);

const colorItemSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true, default: "" },
    hex: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Category name is required"],
      unique: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    description: {
      type: String,
      trim: true,
      default: "",
    },
    image: {
      type: categoryImageSchema,
      default: null,
    },
    features: {
      type: [String],
      default: [],
    },
    bestFor: {
      type: [String],
      default: [],
    },
    thicknessOptions: {
      type: [String],
      default: [],
    },
    availableSizes: {
      type: [String],
      default: [],
    },
    core: {
      name: { type: String, trim: true, default: "" },
      color: { type: String, trim: true, default: "#C8A97E" },
    },
    colors: {
      type: [colorItemSchema],
      default: [],
    },
    status: {
      type: String,
      enum: ["Draft", "Published"],
      default: "Draft",
    },
  },
  { timestamps: true }
);

const Category = mongoose.model("Category", categorySchema);

export default Category;