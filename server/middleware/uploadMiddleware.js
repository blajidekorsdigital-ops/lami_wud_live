import multer from "multer";
import sharp from "sharp";

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  const allowedExtensions = [".jpg", ".jpeg", ".png", ".webp"];
  const extension = file.originalname
    .toLowerCase()
    .slice(file.originalname.lastIndexOf("."));

  if (!allowedExtensions.includes(extension)) {
    return cb(
      new Error("Only JPG, JPEG, PNG, and WEBP images are allowed"),
      false
    );
  }
  cb(null, true);
};

const upload = multer({
  storage,
  limits: { fileSize: MAX_FILE_SIZE, files: 10 },
  fileFilter,
});

export const compressImage = async (fileBuffer) => {
  if (!fileBuffer) {
    throw new Error("Image file is required");
  }

  const metadata = await sharp(fileBuffer).metadata();
  const allowedFormats = ["jpeg", "png", "webp"];

  if (!allowedFormats.includes(metadata.format)) {
    throw new Error("Invalid image. Only JPG, PNG, and WEBP are allowed");
  }

  return await sharp(fileBuffer)
    .rotate()
    .resize({
      width: 2200,
      height: 2200,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({ quality: 88, effort: 5 })
    .toBuffer();
};

const blogUpload = multer({
  storage,
  limits: { fileSize: MAX_FILE_SIZE, files: 25 },
  fileFilter,
});

export const uploadBlogImages = blogUpload.fields([
  { name: "heroImage", maxCount: 1 },
  { name: "image", maxCount: 20 },
]);

const designUpload = multer({
  storage,
  limits: { fileSize: MAX_FILE_SIZE },
  fileFilter,
});

export const uploadDesignImages = designUpload.fields([
  { name: "materialImages" },
  { name: "interiorImages" },
]);

export const uploadCollectionImage = upload.single("coverImage");

export const uploadGalleryImages = designUpload.array("images");

export const uploadCategoryImage = upload.single("image");

const productUpload = multer({
  storage,
  limits: { fileSize: MAX_FILE_SIZE, files: 45 },
  fileFilter,
});

export const uploadProductImages = productUpload.fields([
  { name: "thicknessImage", maxCount: 1 },
  { name: "applicationImages", maxCount: 8 },
  { name: "decorItemImages", maxCount: 4 },
]);

export default upload;