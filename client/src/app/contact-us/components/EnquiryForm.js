"use client";
import React, { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
// import Link from "next/link";
import { ChevronDown, Clock3, Factory, Package } from "lucide-react";
import api from "@/common/apiClient";
import SummaryApi from "@/common/SummaryApi";
import EnquiryModal from "@/components/EnquiryModal";

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

const infoCards = [
  {
    icon: Clock3,
    label: "Response Time",
    value: "Within 1 Business Day",
  },
  {
    icon: Factory,
    label: "Manufactured In",
    value: "Chennai, Tamil Nadu",
  },
  {
    icon: Package,
    label: "Processing",
    value: "2–3 Working Days",
  },
];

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
  "w-full rounded-lg border border-[#E9E4DF] bg-white px-4 py-3.5 text-sm text-[#222222] placeholder:text-gray-400 outline-none focus:border-[#F68B1F] transition-colors";
const labelCls = "block mb-2 text-xs font-semibold text-[#222222]";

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
    <label htmlFor={id} className={labelCls}>
      {label}
    </label>
    <div className="relative">
      <select
        id={id}
        name={id}
        value={value}
        onChange={onChange}
        className={`${inputCls} appearance-none pr-10 ${value ? "" : "text-gray-400"}`}
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
    </div>
  </div>
);

const EnquiryForm = () => {
  const ref = useRef(null);
  const [form, setForm] = useState(initialForm);
  const [agree, setAgree] = useState(false);
  //   const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  //   const [error, setError] = useState("");

  useEffect(() => {
    const els = ref.current?.querySelectorAll("[data-reveal]");
    if (!els?.length) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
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
        toast.success(res?.data?.message || "Enquiry submitted successfully!");

        setForm(initialForm);
        setAgree(false);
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
    <>
      <section
        id="enquiry-form"
        ref={ref}
        className="bg-[#F8F6F2] py-16 w-full"
      >
        <div className={wrapper}>
          <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.3fr] gap-10 lg:gap-10 xl:gap-16 items-start">
            {/* Left */}
            <div className="lg:pt-6">
              <div data-reveal className="flex items-center gap-3 mb-4">
                <span className="h-px w-7 bg-[#F68B1F]" />
                <span className="text-xs font-semibold uppercase tracking-widest text-[#F68B1F]">
                  Send an Enquiry
                </span>
              </div>

              <h2
                data-reveal
                style={{ "--d": "80ms" }}
                className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-[#222222]"
              >
                Tell Us About
                <span className="block text-[#F68B1F]">Your Project</span>
              </h2>

              <p
                data-reveal
                style={{ "--d": "160ms" }}
                className="mt-6 max-w-[520px] text-sm sm:text-base font-normal leading-relaxed text-[#00000099]"
              >
                Share your requirements and our team will respond within one
                business day with product recommendations, availability, and
                pricing.
              </p>

              <div className="mt-8 space-y-3 max-w-[560px]">
                {infoCards.map((c, i) => (
                  <div
                    key={c.label}
                    data-reveal
                    style={{ "--d": `${200 + i * 80}ms` }}
                    className="flex items-center gap-4 rounded-xl border border-[#E9E4DF] bg-white px-4 py-3.5"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#FEF0DC]">
                      <c.icon
                        size={21}
                        strokeWidth={1.8}
                        className="text-[#F68B1F]"
                      />
                    </span>
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-widest text-[#00000080]">
                        {c.label}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-[#222222]">
                        {c.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <div
              data-reveal
              style={{ "--d": "120ms" }}
              className="rounded-3xl border border-[#E9E4DF] bg-white p-6 sm:p-10 shadow-[0_10px_40px_rgba(0,0,0,0.05)]"
            >
              <p className="text-2xl md:text-3xl font-normal text-[#222222]">
                Details
              </p>

              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className={labelCls}>
                      Full Name <span className="text-[#F68B1F]">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Rajesh Kumar"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className={labelCls}>
                      Phone Number <span className="text-[#F68B1F]">*</span>
                    </label>
                    <input
                      id="phone"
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
                    <label htmlFor="email" className={labelCls}>
                      Email Address <span className="text-[#F68B1F]">*</span>
                    </label>
                    <input
                      id="email"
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
                    <label htmlFor="company" className={labelCls}>
                      Company Name{" "}
                      <span className="font-normal text-[#00000099]">
                        (optional)
                      </span>
                    </label>
                    <input
                      id="company"
                      name="company"
                      value={form.company}
                      onChange={handleChange}
                      placeholder="Your company or firm"
                      className={inputCls}
                    />
                  </div>

                  <Select
                    id="product"
                    label="Product"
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
                  <label htmlFor="message" className={labelCls}>
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Describe your project, dimensions, quantities, specific requirements, or any questions for our team…"
                    className={`${inputCls} resize-none`}
                  />
                </div>

                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    checked={agree}
                    onChange={(e) => setAgree(e.target.checked)}
                    className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded border-[#E9E4DF] accent-[#F68B1F]"
                  />
                  <span className="text-xs leading-relaxed text-[#00000099]">
                    I agree to be contacted by Lamiwud regarding my enquiry. We
                    respect your privacy and will never share your details with
                    third parties.
                  </span>
                </label>

                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:gap-4">
                  <button
                    type="submit"
                    disabled={!agree || loading}
                    className="flex-1 rounded-lg bg-[#F68B1F]/90 px-7 py-4 text-sm font-semibold tracking-wide text-white transition-colors duration-200 hover:bg-[#F68B1F] disabled:cursor-not-allowed disabled:bg-[#CCCCCC] disabled:hover:bg-[#CCCCCC]"
                  >
                    {loading ? "Submitting..." : "Submit Enquiry →"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#5A302F] px-7 py-4 text-sm font-semibold tracking-wide text-[#5A302F] transition-colors duration-200 hover:bg-[#5A302F] hover:text-white whitespace-nowrap cursor-pointer"
                  >
                    Request Catalogue
                  </button>
                </div>

                {/* {sent && (
                <p className="text-center text-sm font-medium text-[#5A302F]">
                  Thank you! Our team will contact you shortly.
                </p>
              )}

              {error && (
                <p className="text-center text-sm font-medium text-red-600">
                  {error}
                </p>
              )} */}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Catalogue Enquiry Modal */}
      <EnquiryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
};

export default EnquiryForm;
