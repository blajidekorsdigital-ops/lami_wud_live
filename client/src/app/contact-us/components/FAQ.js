"use client";
import React, { useEffect, useRef, useState } from "react";
// import Link from "next/link";
import { Plus } from "lucide-react";

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

const faqs = [
  {
    q: "How can I request a quotation?",
    a: "Submit the enquiry form with your project details, product requirements, preferred thickness, and quantity. Our team will get back to you with suitable recommendations and pricing.",
  },
  {
    q: "What is the processing time?",
    a: "Orders are generally processed and dispatched within 2–3 working days, depending on the product and project requirements.",
  },
  {
    q: "Do you offer custom colour options?",
    a: "Yes. LAMIWUD offers a wide range of colour, grain, and finish options, with custom colour selections available for suitable project requirements.",
  },
  {
    q: "What thickness options are available?",
    a: "LAMIWUD boards are available in multiple thickness options ranging from 4mm to 25mm, depending on the product category and application.",
  },
  {
    q: "Do you supply across Tamil Nadu?",
    a: "Yes. Our manufacturing facility is based in Chennai, with supply and delivery coverage across major cities and districts throughout Tamil Nadu.",
  },
  {
    q: "How can I download the product catalogue?",
    a: 'Click "Download Catalogue" and access the latest LAMIWUD product collection, specifications, thickness information, colour options, and application details.',
  },
];

const FAQ = () => {
  const ref = useRef(null);
  const [open, setOpen] = useState(null);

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

  return (
    <section ref={ref} className="bg-[#F8F6F2] py-16 w-full">
      <div className={wrapper}>
        <div className="bg-white px-5 py-10 sm:px-10 lg:px-12 lg:py-16 xl:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-10 lg:gap-12 xl:gap-20 items-start">
            {/* Left */}
            <div className="lg:sticky lg:top-28">
              <div data-reveal className="flex items-center gap-3 mb-4">
                <span className="h-px w-7 bg-[#F68B1F]" />
                <span className="text-xs font-semibold uppercase tracking-widest text-[#F68B1F]">
                  FAQ
                </span>
              </div>

              <h2
                data-reveal
                style={{ "--d": "80ms" }}
                className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-[#222222]"
              >
                Frequently
                <span className="block text-[#F68B1F]">Asked Questions</span>
              </h2>

              <p
                data-reveal
                style={{ "--d": "160ms" }}
                className="mt-6 max-w-[460px] text-sm sm:text-base font-normal leading-relaxed text-[#00000099]"
              >
                Answers to the questions we hear most often from homeowners,
                architects, interior designers, and project professionals.
              </p>

              <div data-reveal style={{ "--d": "240ms" }} className="mt-8">
                <button
                  type="button"
                  onClick={() => {
                    document.getElementById("enquiry-form")?.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    });
                  }}
                  className="inline-block bg-[#F68B1F]/90 hover:bg-[#F68B1F] text-white text-sm font-medium tracking-wide px-7 py-3.5 rounded-lg transition-colors duration-200"
                >
                  Still Have Questions? Contact Us →
                </button>
              </div>
            </div>

            {/* Accordion */}
            <div data-reveal style={{ "--d": "120ms" }}>
              {faqs.map((f, i) => {
                const isOpen = open === i;
                return (
                  <div
                    key={f.q}
                    className="border-b border-[#E9E4DF] first:border-t-0"
                  >
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left"
                    >
                      <span className="text-sm sm:text-[15px] font-semibold text-[#222222]">
                        {f.q}
                      </span>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                          isOpen
                            ? "border-[#F68B1F] bg-[#F68B1F] text-white"
                            : "border-[#E9E4DF] bg-[#F7F5F1] text-[#222222]"
                        }`}
                      >
                        <Plus
                          size={15}
                          className={`transition-transform duration-300 ${
                            isOpen ? "rotate-45" : "rotate-0"
                          }`}
                        />
                      </span>
                    </button>

                    <div
                      className={`grid transition-all duration-300 ease-out ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="pb-5 pr-12 text-sm leading-relaxed text-[#00000099]">
                          {f.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
