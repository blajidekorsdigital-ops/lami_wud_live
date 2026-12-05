import { cloudinary } from "@/assets/Cloudinary";
const { mdf, particle, hmr, hdHmr } = cloudinary.productImages;

export const boardsData = {
  mdf: {
    slug: "mdf",
    tag: "01 | MDF BOARDS",
    title: "MDF Boards",
    heroDesc:
      "Smooth, versatile, and designed for furniture applications that demand a refined surface and consistent finish.",
    // brochureUrl: "/brochures/mdf-brochure.pdf",
    heroImage: mdf.hero,
    heroPills: [
      "Smooth Surface",
      "Consistent Core",
      "Easy to Machine",
      "Design Flexibility",
    ],

    whatIsTitle: "Engineered for Consistency.\nMade for Interiors.",
    whatIsParagraphs: [
      "MDF (Medium Density Fibreboard) is a wood-based panel manufactured from refined wood fibres that are combined with resin and formed into a dense, uniform panel under controlled pressure and temperature.",
      "Unlike solid wood, MDF does not have a natural grain direction. Its fibre-based construction gives the panel a relatively smooth and consistent surface. For designers and furniture manufacturers, this consistency makes it one of the most preferred materials in modern interiors.",
    ],
    whatIsCards: [
      {
        title: "Smooth & Uniform Surface",
        desc: "Provides a perfect base for premium laminates, veneers and paints.",
      },
      {
        title: "Consistent Core Density",
        desc: "Uniform thickness and density for reliable performance in every sheet.",
      },
      {
        title: "Easy to Cut & Machine",
        desc: "Ideal for CNC cutting, drilling, routing and intricate applications.",
      },
      {
        title: "Design Flexibility",
        desc: "Accepts a wide range of finishes, textures and decor styles.",
      },
    ],

    whereUsedTag: "WHERE IS MDF USED?",
    whereUsedTitle: "Designed for Every Interior Application",
    whereUsedDesc:
      "MDF is widely used in furniture and interior applications where a smooth finish, clean edges and design flexibility are essential.",
    applicationsList: [
      "Wardrobes",
      "TV & Wall Units",
      "Bedroom Furniture",
      "Decorative Furniture",
      "Study Tables & Shelving",
      "Retail & Commercial Interiors",
    ],
    applicationImages: [
      { label: "Wardrobes", img: mdf.Wardrobes },
      { label: "TV & Wall Units", img: mdf.tvAndWallUnits },
      { label: "Bedroom Furniture", img: mdf.bedroomFurniture },
      { label: "Decorative Furniture", img: mdf.decorativeFurniture },
      { label: "Wardrobes", img: mdf.wardrobesAlternative },
      { label: "TV & Wall Units", img: mdf.tvAndWallUnitsAlternative },
      { label: "Bedroom Furniture", img: mdf.bedroomFurnitureAlternative },
      {
        label: "Decorative Furniture",
        img: mdf.decorativeFurnitureAlternative,
      },
    ],

    thicknesses: ["3mm", "5mm", "8mm", "11mm", "17mm", "18mm", "25mm"],
    defaultThickness: "17mm",
    sizes: ["8ft × 6ft", "8ft × 4ft"],
    defaultSize: "8ft × 6ft",
    thicknessImage: mdf.mdfThickness,

    decorTag: "MADE MORE BEAUTIFUL",
    decorTitle: "Finished with Premium Decor Surfaces",
    decorDesc:
      "Wood-based MDF core + decorative surface + ready-to-use panel. Explore woodgrains, solids, marble and textures.",
    decorItems: [
      {
        title: "Woodgrains",
        subtitle: "Metallic Teak, Oak Nottingham & more",
        img: mdf.woodgrainsDecor,
      },
      {
        title: "Solids",
        subtitle: "Clean matte & modern tones",
        img: mdf.solidsDecor,
      },
      {
        title: "Marble",
        subtitle: "Contemporary natural stone finish",
        img: mdf.marbleDecor,
      },
      {
        title: "Textures",
        subtitle: "Jute, Suede, Boxy & 3D finishes",
        img: mdf.texturesDecor,
      },
    ],
  },

  "particle-board": {
    slug: "particle-board",
    tag: "02 | PARTICLE BOARDS",
    title: "Particle Boards",
    heroDesc:
      "Particle Board is a wood-based panel manufactured from wood particles bonded together with resin under controlled heat and pressure. Practical & cost-effective for panel-based furniture.",
    // brochureUrl: "/brochures/particle-board-brochure.pdf",
    heroImage: particle.hero,
    heroPills: [
      "Wood-Based Core",
      "Consistent Construction",
      "Furniture Friendly",
      "Versatile Applications",
    ],

    whatIsTitle: "A Practical Core for Modern\nFurniture.",
    whatIsParagraphs: [
      "Particle Board is a wood-based panel made from wood particles bonded together using resin under controlled heat and pressure. Its particle-based core provides a practical foundation for furniture manufacturing, particularly where efficient panel construction and consistent surfaces are required.",
      "When used as the core of a prelaminated board, Particle Board is combined with a decorative surface to create a ready-to-use furniture panel. At LAMIWUD, we work with 100% wood-based Particle Board cores.",
    ],
    whatIsCards: [
      {
        title: "A Practical Wood-Based Core",
        desc: "Manufactured using wood particles rather than refined wood fibres for everyday furniture.",
      },
      {
        title: "Consistent Panel Construction",
        desc: "Uniform board format suitable for furniture components and large panel applications.",
      },
      {
        title: "Furniture Friendly",
        desc: "Widely suited to modular and panel-based furniture manufacturing.",
      },
      {
        title: "Versatile Surface Options",
        desc: "Available with a range of decorative finishes for different interiors.",
      },
    ],

    whereUsedTag: "WHERE IS PARTICLE BOARD USED?",
    whereUsedTitle: "Made for Practical Furniture Applications",
    whereUsedDesc:
      "Particle Board is widely used across modular, residential and commercial furniture.",
    applicationsList: [
      "Office Furniture",
      "Storage Units",
      "Study Tables",
      "Shelving",
      "Modular Furniture",
      "Everyday Furniture",
    ],
    applicationImages: [
      { label: "Office Furniture", img: particle.officeFurniture },
      { label: "Storage Units", img: particle.storageUnits },
      { label: "Study Tables", img: particle.studyTables },
      { label: "Shelving", img: particle.shelving },
      { label: "Modular Furniture", img: particle.modularFurniture },
      { label: "Everyday Furniture", img: particle.everydayFurniture },
      { label: "Office Furniture", img: particle.officeFurnitureAlternative },
      { label: "Storage Units", img: particle.storageUnitsAlternative },
    ],

    thicknesses: ["9mm", "11mm", "15mm", "17mm", "18mm", "25mm"],
    defaultThickness: "17mm",
    sizes: ["9ft × 6ft", "8ft × 6ft", "8ft × 4ft"],
    defaultSize: "8ft × 6ft",
    thicknessImage: particle.particleThickness,

    decorTag: "MADE MORE BEAUTIFUL",
    decorTitle: "Practical Core. Beautiful Surface.",
    decorDesc:
      "Pair a practical 100% wood-based core with LAMIWUD's collection of 75+ contemporary decor finishes.",
    decorItems: [
      {
        title: "Woodgrains",
        subtitle: "Golden Teak, Highland Pine & more",
        img: particle.woodgrainsDecor,
      },
      {
        title: "Solids",
        subtitle: "Contemporary solid colours",
        img: particle.solidsDecor,
      },
      {
        title: "Marble",
        subtitle: "Natural stone-inspired surface",
        img: particle.marbleDecor,
      },
      {
        title: "Textures",
        subtitle: "Matte, Suede & Chiffon finishes",
        img: particle.texturesDecor,
      },
    ],
  },

  hmr: {
    slug: "hmr",
    tag: "03 | HMR BOARDS",
    title: "HMR Boards",
    heroDesc:
      "HMR (High Moisture Resistant) Board is a wood-based panel developed for furniture and interior applications where greater resistance to moisture and humid conditions is required compared with standard interior-grade boards.",
    // brochureUrl: "/brochures/hmr-brochure.pdf",
    heroImage: hmr.hero,
    heroPills: [
      "Moisture Resistant",
      "Furniture Friendly",
      "Reliable Core",
      "Versatile Applications",
    ],

    whatIsTitle: "More Resistance. More Possibilities.",
    whatIsParagraphs: [
      "HMR (High Moisture Resistant) Board is a wood-based panel developed to provide greater moisture resistance than standard interior-grade boards.",
      "At LAMIWUD, HMR forms part of our 100% wood-based core material range, giving furniture manufacturers and designers a dependable option for applications where moisture resistance is an important consideration.",
    ],
    whatIsCards: [
      {
        title: "Moisture Resistant",
        desc: "Designed to perform better in humid and moisture-prone environments.",
      },
      {
        title: "Furniture Friendly",
        desc: "Suitable for a wide range of furniture manufacturing applications.",
      },
      {
        title: "Practical Core Choice",
        desc: "Provides a dependable alternative where moisture resistance matters.",
      },
      {
        title: "Design Versatility",
        desc: "Can be paired with decorative surfaces for modern furniture applications.",
      },
    ],

    whereUsedTag: "WHERE IS HMR USED?",
    whereUsedTitle: "Designed for Moisture Prone Spaces.",
    whereUsedDesc:
      "HMR is particularly suitable for furniture applications where moisture and humidity are important considerations.",
    applicationsList: [
      "Modular Kitchens",
      "Utility Areas",
      "Cabinets",
      "Kitchen Storage",
      "Moisture-Prone Applications",
      "Everyday Furniture",
    ],
    applicationImages: [
      { label: "Modular Kitchens", img: hmr.modularKitchens },
      { label: "Utility Areas", img: hmr.utilityAreas },
      { label: "Cabinets", img: hmr.cabinets },
      { label: "Wardrobes", img: hmr.wardrobes },
      { label: "TV & Wall Units", img: hmr.tvAndWallUnits },
      { label: "Bedroom Furniture", img: hmr.bedroomFurniture },
      { label: "Decorative Furniture", img: hmr.decorativeFurniture },
      { label: "Kitchen Storage", img: hmr.kitchenStorage },
    ],

    thicknesses: ["17mm", "18mm", "25mm"],
    defaultThickness: "17mm",
    sizes: ["8ft × 6ft", "8ft × 4ft"],
    defaultSize: "8ft × 6ft",
    thicknessImage: hmr.hmrThickness,

    decorTag: "HMR IN MODERN INTERIORS",
    decorTitle: "Performance Where It Matters.",
    decorDesc:
      "Explore HMR boards across kitchen, utility and furniture applications with LAMIWUD's range of decorative surfaces.",
    decorItems: [
      {
        title: "Woodgrains",
        subtitle: "Sonama Oak, Sandal Wood & more",
        img: hmr.woodgrainsDecor,
      },
      {
        title: "Solids",
        subtitle: "Moisture-ready modern finishes",
        img: hmr.solidsDecor,
      },
      {
        title: "Modern",
        subtitle: "Clean surfaces for kitchens",
        img: hmr.modernDecor,
      },
      {
        title: "Natural",
        subtitle: "Subtle nature-inspired textures",
        img: hmr.naturalDecor,
      },
    ],
  },

  hdhmr: {
    slug: "hdhmr",
    tag: "04 | HDHMR BOARDS",
    title: "HDHMR Boards",
    heroDesc:
      "HDHMR (High Density High Moisture Resistant) Board is a wood-based panel engineered with a higher-density core and enhanced moisture-resistant properties. It is designed for demanding furniture and interior applications where density and moisture resistance are important.",
    // brochureUrl: "/brochures/hdhmr-brochure.pdf",
    heroImage: hdHmr.hero,
    heroPills: [
      "800+ Density Range",
      "Moisture Resistant",
      "Strong Core Choice",
      "Premium Versatility",
    ],

    whatIsTitle: "High Density. Built for Demanding Applications.",
    whatIsParagraphs: [
      "HDHMR (High Density High Moisture Resistant) Board is a wood-based panel engineered with a higher-density core and enhanced moisture-resistant properties, making it a popular choice for demanding furniture and interior applications.",
      "At LAMIWUD, HDHMR is part of our 100% wood-based core material range. Our LAMIWUD HDHMR boards are in the 800+ density range, bringing together a denser core and decorative possibilities through prelamination.",
    ],
    whatIsCards: [
      {
        title: "High Density",
        desc: "800+ density range core makes HDHMR suitable where a denser board is preferred.",
      },
      {
        title: "Moisture Resistant",
        desc: "Engineered to offer higher moisture resistance for humid and moisture-prone applications.",
      },
      {
        title: "Premium Core Choice",
        desc: "A strong option when density, moisture resistance and furniture versatility are required.",
      },
      {
        title: "Furniture Versatility",
        desc: "Designed for demanding furniture and interior applications.",
      },
    ],

    whereUsedTag: "WHERE IS HDHMR USED?",
    whereUsedTitle: "Built for Demanding Furniture.",
    whereUsedDesc:
      "HDHMR is suited to furniture applications where a combination of density and moisture resistance is preferred.",
    applicationsList: [
      "Modular Kitchens",
      "Premium Cabinets",
      "Utility Areas",
      "Wardrobes",
      "High-Use Furniture",
      "Moisture-Prone Applications",
    ],
    applicationImages: [
      { label: "Modular Kitchens", img: hdHmr.modularKitchens },
      { label: "Premium Cabinets", img: hdHmr.premiumCabinets },
      { label: "Wardrobes", img: hdHmr.wardrobes },
      { label: "TV & Wall Units", img: hdHmr.tvAndWallUnits },
      { label: "Bedroom Furniture", img: hdHmr.bedroomFurniture },
      { label: "Decorative Furniture", img: hdHmr.decorativeFurniture },
      { label: "Utility Areas", img: hdHmr.utilityAreas },
      { label: "High-Use Furniture", img: hdHmr.highUseFurniture },
    ],

    thicknesses: ["3mm", "5mm", "8mm", "11mm", "17mm", "18mm", "25mm"],
    defaultThickness: "17mm",
    sizes: ["8ft × 6ft", "8ft × 4ft"],
    defaultSize: "8ft × 6ft",
    thicknessImage: hdHmr.hdHmrThickness,

    decorTag: "HDHMR IN MODERN INTERIORS",
    decorTitle: "A Denser Core. A Refined Finish.",
    decorDesc:
      "Bring performance and design together with HDHMR boards finished in LAMIWUD's range of premium decor surfaces.",
    decorItems: [
      {
        title: "Woodgrains",
        subtitle: "Columbian Walnut, Midnight Oak & more",
        img: hdHmr.woodgrainsDecor,
      },
      {
        title: "Solids",
        subtitle: "Sleek solid decor options",
        img: hdHmr.solidsDecor,
      },
      {
        title: "Modern",
        subtitle: "Statement luxury finishes",
        img: hdHmr.modernDecor,
      },
      {
        title: "Textured",
        subtitle: "Boxy, Suede & 3D textures",
        img: hdHmr.texturedDecor,
      },
    ],
  },
};
