import * as productRepo from "../repositories/productRepo.js";
import * as categoryRepo from "../repositories/categoryRepo.js";
import { uploadToCloudinary, deleteFromCloudinary } from "../utils/cloudinaryUtil.js";
import { paginationHelper } from "../utils/paginationHelper.js";

const PRODUCT_FOLDER = "lami-wuds/products";

const toSlug = (text = "") =>
  text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const buildUniqueSlug = async (name, excludeId = null) => {
  const base = toSlug(name) || "product";
  let candidate = base;
  let count = 2;

  while (true) {
    const existing = await productRepo.getProductBySlugRepo(candidate);
    if (!existing || (excludeId && existing._id.toString() === excludeId.toString())) {
      return candidate;
    }
    candidate = `${base}-${count++}`;
  }
};

const uploadSingleProductImage = async (file) => {
  const result = await uploadToCloudinary(file.buffer, PRODUCT_FOLDER);
  return {
    url: result.url,
    public_id: result.publicId,
    originalFilename: file.originalname,
  };
};

const deleteCloudinaryImages = async (publicIds = []) => {
  for (const publicId of publicIds) {
    if (publicId) {
      await deleteFromCloudinary(publicId).catch((err) => {
        console.error("Product image deletion failed:", err);
      });
    }
  }
};

const collectProductPublicIds = (product) => {
  const ids = [];
  if (product.specsSection?.image?.public_id) {
    ids.push(product.specsSection.image.public_id);
  }
  (product.whereUsedSection?.applicationImages || []).forEach((item) => {
    if (item.image?.public_id) ids.push(item.image.public_id);
  });
  (product.decorSection?.items || []).forEach((item) => {
    if (item.image?.public_id) ids.push(item.image.public_id);
  });
  return ids;
};

export const createProductService = async (data, files = {}) => {
  if (!data.category) throw new Error("Category is required");
  if (!data.productName?.trim()) throw new Error("Product name is required");

  const category = await categoryRepo.getCategoryByIdRepo(data.category);
  if (!category) throw new Error("Invalid category selected");

  const existingForCategory = await productRepo.getProductByCategoryIdRepo(data.category);
  if (existingForCategory) {
    throw new Error(
      `A product already exists for "${category.name}". Please edit the existing product instead.`
    );
  }

  if ((data.applicationItemsMeta || []).length > 8) {
    throw new Error("Maximum 8 application images are allowed");
  }
  if ((data.decorItemsMeta || []).length > 4) {
    throw new Error("Maximum 4 decor items are allowed");
  }

  const slug = await buildUniqueSlug(data.productName);
  const newlyUploadedIds = [];

  try {
    const thicknessFile = files.thicknessImage?.[0] || null;
    const appFiles = files.applicationImages || [];
    const decorFiles = files.decorItemImages || [];

    let thicknessImg = null;
    if (thicknessFile) {
      thicknessImg = await uploadSingleProductImage(thicknessFile);
      newlyUploadedIds.push(thicknessImg.public_id);
    }

    let appFileIdx = 0;
    const applicationImages = [];
    for (const meta of data.applicationItemsMeta || []) {
      if (!meta.hasNewFile) continue;
      const file = appFiles[appFileIdx++];
      if (!file) throw new Error(`Missing image file for application "${meta.label}"`);
      const uploaded = await uploadSingleProductImage(file);
      newlyUploadedIds.push(uploaded.public_id);
      applicationImages.push({ label: meta.label, image: uploaded });
    }

    let decorFileIdx = 0;
    const decorItems = [];
    for (const meta of data.decorItemsMeta || []) {
      if (!meta.hasNewFile) continue;
      const file = decorFiles[decorFileIdx++];
      if (!file) throw new Error(`Missing image file for decor item "${meta.title}"`);
      const uploaded = await uploadSingleProductImage(file);
      newlyUploadedIds.push(uploaded.public_id);
      decorItems.push({
        title: meta.title,
        subtitle: meta.subtitle || "",
        image: uploaded,
      });
    }

    return await productRepo.createProductRepo({
      category: data.category,
      productName: data.productName.trim(),
      slug,
      heroTag: data.heroTag || "",
      whatIsSection: data.whatIsSection || {},
      whereUsedSection: {
        ...(data.whereUsedSection || {}),
        applicationImages,
      },
      specsSection: {
        ...(data.specsSection || {}),
        image: thicknessImg,
      },
      decorSection: {
        ...(data.decorSection || {}),
        items: decorItems,
      },
      status: data.status || "Draft",
      catalogueVisibility:
        data.catalogueVisibility !== undefined ? data.catalogueVisibility : true,
    });
  } catch (error) {
    await deleteCloudinaryImages(newlyUploadedIds);
    throw error;
  }
};

export const getAllProductsService = async (query = {}) => {
  const { paginate, page, limit, skip } = paginationHelper(query);
  const filter = {};

  if (query.category) filter.category = query.category;
  if (query.status) filter.status = query.status;
  if (query.catalogueVisibility !== undefined) {
    filter.catalogueVisibility = query.catalogueVisibility === "true";
  }
  if (query.search) {
    filter.productName = { $regex: query.search, $options: "i" };
  }

  const [products, total, summary] = await Promise.all([
    productRepo.getAllProductsRepo(filter, skip, limit, paginate),
    productRepo.countProductsRepo(filter),
    productRepo.getProductCountsRepo(),
  ]);

  return {
    summary,
    products,
    pagination: {
      total,
      page: paginate ? page : 1,
      limit: paginate ? limit : total,
      totalPages: paginate ? Math.ceil(total / limit) : 1,
    },
  };
};

export const getProductByIdService = async (id) => {
  const product = await productRepo.getProductByIdRepo(id);
  if (!product) throw new Error("Product not found");
  return product;
};

export const getProductBySlugService = async (slug) => {
  const product = await productRepo.getProductBySlugRepo(slug);
  if (!product) throw new Error("Product not found");
  return product;
};

export const updateProductService = async (id, data, files = {}) => {
  const existingProduct = await productRepo.getProductByIdRepo(id);
  if (!existingProduct) throw new Error("Product not found");

 if (data.category) {
    const category = await categoryRepo.getCategoryByIdRepo(data.category);
    if (!category) throw new Error("Invalid category selected");

    const existingForCategory = await productRepo.getProductByCategoryIdRepo(data.category);
    if (existingForCategory && existingForCategory._id.toString() !== id.toString()) {
      throw new Error(
        `A product already exists for "${category.name}". Each category can only have one product.`
      );
    }
  }

  if ((data.applicationItemsMeta || []).length > 8) {
    throw new Error("Maximum 8 application images are allowed");
  }
  if ((data.decorItemsMeta || []).length > 4) {
    throw new Error("Maximum 4 decor items are allowed");
  }

  const newlyUploadedIds = [];
  const oldIdsToDelete = [];

  try {
    const thicknessFile = files.thicknessImage?.[0] || null;
    const appFiles = files.applicationImages || [];
    const decorFiles = files.decorItemImages || [];

    const updateData = {
      ...(data.category ? { category: data.category } : {}),
      ...(data.productName ? { productName: data.productName.trim() } : {}),
      ...(data.heroTag !== undefined ? { heroTag: data.heroTag } : {}),
      ...(data.status !== undefined ? { status: data.status } : {}),
      ...(data.catalogueVisibility !== undefined
        ? { catalogueVisibility: data.catalogueVisibility }
        : {}),
    };

    if (data.productName) {
      updateData.slug = await buildUniqueSlug(data.productName, id);
    }

    if (data.whatIsSection) {
      updateData.whatIsSection = data.whatIsSection;
    }

    if (data.whereUsedSection || data.applicationItemsMeta) {
      const existingApps = existingProduct.whereUsedSection?.applicationImages || [];
      const existingAppMap = new Map(existingApps.map((item) => [item._id.toString(), item]));

      let appFileIdx = 0;
      const nextAppImages = [];
      const retainedAppPublicIds = new Set();

      for (const meta of data.applicationItemsMeta || []) {
        if (meta.hasNewFile) {
          const file = appFiles[appFileIdx++];
          if (!file) throw new Error(`Missing image file for application "${meta.label}"`);
          const uploaded = await uploadSingleProductImage(file);
          newlyUploadedIds.push(uploaded.public_id);
          nextAppImages.push({ label: meta.label, image: uploaded });
        } else if (meta.existingId && existingAppMap.has(meta.existingId)) {
          const prev = existingAppMap.get(meta.existingId);
          if (prev.image?.public_id) retainedAppPublicIds.add(prev.image.public_id);
          nextAppImages.push({ _id: prev._id, label: meta.label, image: prev.image });
        }
      }

      existingApps.forEach((item) => {
        if (item.image?.public_id && !retainedAppPublicIds.has(item.image.public_id)) {
          oldIdsToDelete.push(item.image.public_id);
        }
      });

      updateData.whereUsedSection = {
        ...(data.whereUsedSection || {}),
        applicationImages: nextAppImages,
      };
    }

    if (data.specsSection || thicknessFile || data.removeThicknessImage) {
      let nextSpecsImage = existingProduct.specsSection?.image || null;

      if (thicknessFile) {
        const uploaded = await uploadSingleProductImage(thicknessFile);
        newlyUploadedIds.push(uploaded.public_id);
        if (nextSpecsImage?.public_id) oldIdsToDelete.push(nextSpecsImage.public_id);
        nextSpecsImage = uploaded;
      } else if (data.removeThicknessImage) {
        if (nextSpecsImage?.public_id) oldIdsToDelete.push(nextSpecsImage.public_id);
        nextSpecsImage = null;
      }

      updateData.specsSection = {
        ...(data.specsSection || {
          thicknesses: existingProduct.specsSection?.thicknesses || [],
          defaultThickness: existingProduct.specsSection?.defaultThickness || "",
          sizes: existingProduct.specsSection?.sizes || [],
          defaultSize: existingProduct.specsSection?.defaultSize || "",
        }),
        image: nextSpecsImage,
      };
    }

    if (data.decorSection || data.decorItemsMeta) {
      const existingDecor = existingProduct.decorSection?.items || [];
      const existingDecorMap = new Map(existingDecor.map((item) => [item._id.toString(), item]));

      let decorFileIdx = 0;
      const nextDecorItems = [];
      const retainedDecorPublicIds = new Set();

      for (const meta of data.decorItemsMeta || []) {
        if (meta.hasNewFile) {
          const file = decorFiles[decorFileIdx++];
          if (!file) throw new Error(`Missing image file for decor item "${meta.title}"`);
          const uploaded = await uploadSingleProductImage(file);
          newlyUploadedIds.push(uploaded.public_id);
          nextDecorItems.push({
            title: meta.title,
            subtitle: meta.subtitle || "",
            image: uploaded,
          });
        } else if (meta.existingId && existingDecorMap.has(meta.existingId)) {
          const prev = existingDecorMap.get(meta.existingId);
          if (prev.image?.public_id) retainedDecorPublicIds.add(prev.image.public_id);
          nextDecorItems.push({
            _id: prev._id,
            title: meta.title,
            subtitle: meta.subtitle || "",
            image: prev.image,
          });
        }
      }

      existingDecor.forEach((item) => {
        if (item.image?.public_id && !retainedDecorPublicIds.has(item.image.public_id)) {
          oldIdsToDelete.push(item.image.public_id);
        }
      });

      updateData.decorSection = {
        ...(data.decorSection || {}),
        items: nextDecorItems,
      };
    }

    const updated = await productRepo.updateProductRepo(id, updateData);
    if (!updated) throw new Error("Failed to update product");

    await deleteCloudinaryImages(oldIdsToDelete);
    return updated;
  } catch (error) {
    await deleteCloudinaryImages(newlyUploadedIds);
    throw error;
  }
};

export const updateProductStatusService = async (id, status) => {
  const existing = await productRepo.getProductByIdRepo(id);
  if (!existing) throw new Error("Product not found");
  if (!["Draft", "Published"].includes(status)) {
    throw new Error("Status must be Draft or Published");
  }
  return await productRepo.updateProductStatusRepo(id, status);
};

export const deleteProductService = async (id) => {
  const existing = await productRepo.getProductByIdRepo(id);
  if (!existing) throw new Error("Product not found");

  const publicIds = collectProductPublicIds(existing);
  await productRepo.deleteProductRepo(id);
  await deleteCloudinaryImages(publicIds);

  return {
    message: "Product deleted successfully",
    deletedProduct: existing,
  };
};