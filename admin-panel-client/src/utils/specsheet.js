const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export function openSpecsheet(design, seriesName = "") {
  const w = window.open("", "_blank");
  if (!w) return false; // popup blocked

  const row = (k, v) =>
    `<tr><td class="k">${esc(k)}</td><td>${esc(v || "-")}</td></tr>`;

  const statusLabel = design.status === "Published" ? "Published" : "Draft";

  w.document.write(`<!doctype html><html><head><meta charset="utf-8"/>
<title>${esc(design.name)} - Specsheet</title>
<style>
  body{font-family:Poppins,Arial,sans-serif;color:#222;margin:0;padding:32px}
  .head{background:#3a2624;color:#fff;padding:20px 24px;border-radius:10px}
  .head h1{margin:0;font-size:22px}.head p{margin:4px 0 0;font-size:12px;opacity:.7}
  .imgs{display:flex;gap:16px;margin:20px 0}
  .imgs img{flex:1;min-width:0;height:200px;object-fit:cover;border-radius:8px}
  table{width:100%;border-collapse:collapse;font-size:13px}
  td{padding:10px 8px;border-bottom:1px solid #e9e4df}.k{color:#777;width:38%}
  .desc{margin-top:18px;border-left:3px solid #f68b1f;padding-left:12px;font-size:13px;font-style:italic;color:#444}
</style></head><body>
  <div class="head"><h1>${esc(design.name)}</h1><p>${esc(seriesName || "Decor Design")}</p></div>
  <div class="imgs">
    ${design.materialImage ? `<img src="${esc(design.materialImage)}"/>` : ""}
    ${design.appliedImage ? `<img src="${esc(design.appliedImage)}"/>` : ""}
  </div>
  <table>
    ${row("Design Series", seriesName)}
    ${row("Available Sizes", design.sizes?.join(", "))}
    ${row("Finish & Texture", design.finish?.join(", "))}
    ${row("Features", design.features?.join(", "))}
    ${row("Catalog Status", statusLabel)}
  </table>
  ${design.description ? `<p class="desc">${esc(design.description)}</p>` : ""}
</body></html>`);
  w.document.close();
  setTimeout(() => w.print(), 600);
  return true;
}