"use client";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { X, ChevronDown } from "lucide-react";
import { cloudinary } from "@/assets/Cloudinary";
import api from "@/common/apiClient";
import SummaryApi from "@/common/SummaryApi";

const products = [
  "Metallic Teak",
  "Metallic Walnut",
  "Oak Nottingham",
  "Golden Teak",
  "Highland Pine",
  "Sandal Wood",
  "Sonama Oak Dark",
  "Sonama Oak Light",
  "Midnight Oak",
  "Columbian Walnut",
  "Asian Maple",
  "Bavarian Beech",
  "European Oak Light",
  "European Oak Dark",
  "Jute Dark",
  "Jute Light",
  "Marble",
];

const categories = ["MDF", "Particle Board", "HMR", "HDHMR"];
const thicknesses = [
  "3mm",
  "5mm",
  "8mm",
  "9mm",
  "11mm",
  "15mm",
  "17mm",
  "18mm",
  "25mm",
];
const colours = [
  "Natural Woodgrain",
  "Light Wood",
  "Dark Wood / Walnut",
  "Solid Colour",
  "Marble",
  "Textured",
  "Custom Colour",
];

const inputCls =
  "w-full rounded-lg border border-[#E9E4DF] bg-white px-3.5 py-3 text-sm text-[#222222] placeholder:text-gray-400 outline-none focus:border-[#F68B1F] transition-colors";
const labelCls = "block mb-1.5 text-xs font-semibold text-[#222222]";

const initialForm = {
  name: "",
  phone: "",
  email: "",
  company: "",
  product: "",
  category: "",
  thickness: "",
  colour: "",
  message: "",
};

const Select = ({
  id,
  label,
  value,
  onChange,
  options,
  placeholder = "Select",
}) => (
  <div>
    <label htmlFor={`modal-${id}`} className={labelCls}>
      {label}
    </label>
    <div className="relative">
      <select
        id={`modal-${id}`}
        name={id}
        value={value}
        onChange={onChange}
        className={`${inputCls} appearance-none pr-9 ${
          value ? "" : "text-gray-400"
        }`}
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
    </div>
  </div>
);

const EnquiryModal = ({ isOpen, onClose }) => {
  const [form, setForm] = useState(initialForm);
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);

  const PDF = cloudinary.cataloguesPdf.allCatalogues.replace(
    "/upload/",
    "/upload/fl_attachment/",
  );

  // Prevent background scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Handle ESC key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const triggerDownload = () => {
    const link = document.createElement("a");
    link.href = PDF;
    link.setAttribute("download", "Lamiwud-Catalogue.pdf");
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!agree || loading) return;

    try {
      setLoading(true);

      const payload = {
        fullName: form.name,
        phoneNumber: form.phone,
        emailAddress: form.email,
        companyName: form.company,
        product: form.product,
        productCategory: form.category,
        preferredThickness: form.thickness,
        preferredColour: form.colour,
        message: form.message,
        agreeToContact: agree,
      };

      const res = await api({
        url: SummaryApi.createEnquiry.url,
        method: SummaryApi.createEnquiry.method,
        data: payload,
      });

      if (res?.data?.success) {
        toast.success(
          res?.data?.message || "Enquiry submitted! Downloading catalogue...",
        );

        // Trigger Catalogue PDF download
        triggerDownload();

        // Reset and close modal
        setForm(initialForm);
        setAgree(false);
        onClose();
      } else {
        toast.error(
          res?.data?.message || "Failed to submit enquiry. Please try again.",
        );
      }
    } catch (err) {
      toast.error(
        err?.response?.data?.message ||
          "Failed to submit enquiry. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-3 sm:p-5 backdrop-blur-xs transition-opacity duration-300"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex flex-col w-full max-w-2xl max-h-[92vh] overflow-hidden bg-white shadow-2xl"
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between border-b border-[#E9E4DF] px-6 py-5 bg-[#F8F6F2]">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="h-px w-6 bg-[#F68B1F]" />
              <span className="text-[11px] font-semibold uppercase tracking-widest text-[#F68B1F]">
                Catalogue Access
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-semibold text-[#222222]">
              Download Product Catalogue
            </h3>
            <p className="mt-1 text-xs text-[#00000080]">
              Please fill out the form below. Your catalogue download will begin
              automatically upon submission.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-8 w-8 items-center justify-center rounded-full text-gray-500 hover:bg-gray-200 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Form Body */}
        <div className="overflow-y-auto p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="modal-name" className={labelCls}>
                  Full Name <span className="text-[#F68B1F]">*</span>
                </label>
                <input
                  id="modal-name"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Rajesh Kumar"
                  className={inputCls}
                />
              </div>

              <div>
                <label htmlFor="modal-phone" className={labelCls}>
                  Phone Number <span className="text-[#F68B1F]">*</span>
                </label>
                <input
                  id="modal-phone"
                  name="phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  className={inputCls}
                />
              </div>

              <div>
                <label htmlFor="modal-email" className={labelCls}>
                  Email Address <span className="text-[#F68B1F]">*</span>
                </label>
                <input
                  id="modal-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="rajesh@company.com"
                  className={inputCls}
                />
              </div>

              <div>
                <label htmlFor="modal-company" className={labelCls}>
                  Company Name{" "}
                  <span className="font-normal text-[#00000080]">(optional)</span>
                </label>
                <input
                  id="modal-company"
                  name="company"
                  value={form.company}
                  onChange={handleChange}
                  placeholder="Your firm or studio"
                  className={inputCls}
                />
              </div>

              <Select
                id="product"
                label="Product of Interest"
                value={form.product}
                onChange={handleChange}
                options={products}
              />

              <Select
                id="category"
                label="Product Category"
                value={form.category}
                onChange={handleChange}
                options={categories}
              />

              <Select
                id="thickness"
                label="Preferred Thickness"
                value={form.thickness}
                onChange={handleChange}
                options={thicknesses}
              />

              <Select
                id="colour"
                label="Preferred Colour"
                value={form.colour}
                onChange={handleChange}
                options={colours}
              />
            </div>

            <div>
              <label htmlFor="modal-message" className={labelCls}>
                Message <span className="font-normal text-[#00000080]">(optional)</span>
              </label>
              <textarea
                id="modal-message"
                name="message"
                rows={3}
                value={form.message}
                onChange={handleChange}
                placeholder="Share project details, requirements, or any questions..."
                className={`${inputCls} resize-none`}
              />
            </div>

            <label className="flex cursor-pointer items-start gap-2.5 pt-1">
              <input
                type="checkbox"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-[#E9E4DF] accent-[#F68B1F]"
              />
              <span className="text-xs leading-relaxed text-[#00000080]">
                I agree to be contacted by Lamiwud regarding my enquiry. We
                respect your privacy and will never share your details with third
                parties.
              </span>
            </label>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                type="submit"
                disabled={!agree || loading}
                className="w-full rounded-lg bg-[#F68B1F] px-6 py-3.5 text-sm font-semibold tracking-wide text-white transition-colors duration-200 hover:bg-[#e07a14] disabled:cursor-not-allowed disabled:bg-gray-300 flex items-center justify-center gap-2"
              >
                {loading && (
                  <span className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
                )}
                {loading ? "Submitting..." : "Submit & Download Catalogue →"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EnquiryModal;