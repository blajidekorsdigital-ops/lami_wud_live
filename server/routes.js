import { Router } from "express";
import enquiryRoutes from "./routes/enquiryRoutes.js";
import blogRoutes from "./routes/blogRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";
import collectionRoutes from "./routes/collectionRoutes.js";
import designRoutes from "./routes/designRoutes.js";
import galleryRoutes from "./routes/galleryRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import productRoutes from "./routes/productRoutes.js";

const router = Router();

router.use("/enquiries", enquiryRoutes);

router.use("/blogs", blogRoutes);

router.use("/auth", authRoutes);

router.use("/notifications", notificationRoutes);

router.use("/collection", collectionRoutes);

router.use("/designs", designRoutes);

router.use("/gallery", galleryRoutes);

router.use("/categories", categoryRoutes);
router.use("/products", productRoutes);


export default router;