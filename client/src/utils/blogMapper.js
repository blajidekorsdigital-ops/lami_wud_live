export const mapBlogItem = (b, fallbackImg = "") => {
  const firstTextBlock = b.content?.find((c) => c.type === "text")?.text || "";

  const totalWords = (b.content || [])
    .map((c) => c.text || c.items?.join(" ") || "")
    .join(" ")
    .replace(/<[^>]*>/g, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const readMinutes = Math.max(1, Math.ceil(totalWords / 200));

  return {
    id: b._id,
    title: b.title || "",

    category:
      typeof b.category === "string" ? b.category : b.category?.name || "",

    tags: b.tags || [],
    author: b.author || b.createdBy?.name || "Lami Woods Editorial Team",

    date: b.createdAt
      ? new Date(b.createdAt).toLocaleDateString("en-US", {
          month: "long",
          year: "numeric",
        })
      : "",

    read: `${readMinutes} min read`,
    readTime: readMinutes,
    excerpt: firstTextBlock,

    image:
      b.heroimage?.url ||
      b.content?.find((c) => c.type === "image" && c.imageurl?.url)?.imageurl
        ?.url ||
      fallbackImg,
  };
};
