const names = [
  "Priya Sharma", "Arun Kumar", "Meena Devi", "Karthik R", "Suresh Babu",
  "Lakshmi N", "Vignesh S", "Divya P", "Ramesh K", "Anitha M",
];
const categories = ["MDF", "HMR", "Particle Board", "Prelam"];
const statuses = ["new", "contacted", "closed"];

export const inquiries = Array.from({ length: 25 }, (_, i) => ({
  id: i + 1,
  fullName: names[i % names.length],
  mobile: `98765432${10 + i}`,
  contactMethod: i % 2 === 0 ? "WhatsApp" : "Call",
  productCategory: categories[i % categories.length],
  product: "Boards",
  colour: "Acrylic wood",
  thickness: "5 inches",
  notes:
    "We are about to renovate our home so need quickly and need clarifications, kindly call back.",
  status: statuses[i % statuses.length],
  date: `2026-05-${String((i % 28) + 1).padStart(2, "0")}`,
  internalNotes: [],
}));