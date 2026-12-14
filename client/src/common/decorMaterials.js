export const flattenMaterials = (designs = []) =>
  designs
    .flatMap((d) =>
      (d.materialImages || []).map((m, i) => ({
        ...m,
        id: m._id,
        designId: d._id,
        seriesId: m.collection?._id || m.collection || "",
        seriesName: m.collection?.collectionName || "",
        interiors: [
          ...(m.interiorImages || []),
          ...(i === 0 ? d.interiorImages || [] : []), // pazhaya data
        ],
      })),
    )
    .filter((m) => m.url && m.status === "Published" && m.catalogueVisibility !== false);