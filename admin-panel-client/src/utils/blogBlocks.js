let n = 0;
export const uid = () => `b${Date.now()}-${++n}`;

export const BLOCK_TYPES = [
  { type: "heading", label: "Heading" },
  { type: "text", label: "Paragraph" },
  { type: "list", label: "List" },
  { type: "image", label: "Image" },
  { type: "quote", label: "Quote" },
  { type: "code", label: "Code" },
  { type: "link", label: "Link" },
  { type: "proTip", label: "Pro Tip" },
  { type: "button", label: "Button" },
  { type: "table", label: "Table" },
];

// block shape used inside the editor
export const newBlock = (type) => ({
  uid: uid(),
  type,
  text: "",
  href: "",
  level: "h2",
  style: "bullet",
  itemsText: "", // list items, one line = one item
  buttonTarget: "_self",
  imageUrl: "",
  publicId: "",
  file: null,
  preview: "",
  // table fields
  caption: "",
  headers: type === "table" ? ["Column 1", "Column 2"] : [],
  rows: type === "table" ? [["", ""]] : [],
});

// backend block -> editor block
export const fromApiBlock = (c) => ({
  ...newBlock(c.type),
  text: c.text || "",
  href: c.href || "",
  level: c.level || "h2",
  style: c.style || "bullet",
  itemsText: (c.items || []).join("\n"),
  buttonTarget: c.buttonTarget || "_self",
  imageUrl: c.imageurl?.url || "",
  publicId: c.imageurl?.publicId || "",
  // table
  caption: c.tableCaption || "",
  headers: c.tableHeaders?.length ? c.tableHeaders : ["Column 1", "Column 2"],
  rows: c.tableRows?.length ? c.tableRows : [["", ""]],
});

// editor block -> backend block (returns null for empty / incomplete blocks)
export const serializeBlock = (b) => {
  const text = b.text.trim();

  switch (b.type) {
    case "heading":
      return text ? { type: "heading", text, level: b.level } : null;
    // text / quote / proTip: may contain bold / italic / underline HTML tags
    case "text":
    case "quote":
    case "proTip": {
      const plain = text
        .replace(/<[^>]*>/g, "")
        .replace(/&nbsp;/g, " ")
        .trim();
      return plain ? { type: b.type, text } : null;
    }
    case "code":
      return text ? { type: "code", text } : null;
    case "list": {
      const items = b.itemsText.split("\n").map((s) => s.trim()).filter(Boolean);
      return items.length ? { type: "list", style: b.style, items } : null;
    }
    case "link":
      return text && b.href.trim()
        ? { type: "link", text, href: b.href.trim() }
        : null;
    case "button":
      return text && b.href.trim()
        ? { type: "button", text, href: b.href.trim(), buttonTarget: b.buttonTarget }
        : null;
    case "image":
      if (b.file) return { type: "image" }; // backend merges the uploaded file
      if (b.imageUrl)
        return { type: "image", imageurl: { url: b.imageUrl, publicId: b.publicId } };
      return null;
    case "table": {
      const headers = (b.headers || []).map((h) => h.trim());
      const rows = (b.rows || [])
        .map((row) => row.map((cell) => cell.trim()))
        .filter((row) => row.some(Boolean)); // skip fully empty rows

      const hasHeader = headers.some(Boolean);
      const hasRows = rows.length > 0;
      if (!hasHeader && !hasRows) return null;

      return {
        type: "table",
        tableCaption: b.caption.trim(),
        tableHeaders: headers,
        tableRows: rows,
      };
    }
    default:
      return null;
  }
};

export const hasContent = (b) => serializeBlock(b) !== null;