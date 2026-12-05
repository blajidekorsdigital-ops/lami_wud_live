"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import EnquiryModal from "@/components/EnquiryModal";

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

// Button styles - add more variants here if needed
const buttonStyles = {
  primary:
    "bg-[#F68B1F]/90 hover:bg-[#F68B1F] text-white border border-transparent",
  outline:
    "bg-white text-[#5A302F] border border-[#E9E4DF] hover:border-[#F68B1F] hover:text-[#F68B1F]",
  dark: "bg-[#3A2624] hover:bg-[#5A302F] text-white border border-transparent",
};

const themes = {
  light: { title: "text-[#222222]", text: "text-[#00000099]" },
  dark: { title: "text-white", text: "text-white/70" },
};

const CtaSection = ({
  title = "Ready to Work with",
  highlight = "Lamiwud?",
  text = "",
  buttons = [],
  bg = "bg-[#F7F5F1]",
  theme = "light",
}) => {
  const ref = useRef(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const t = themes[theme] || themes.light;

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
    <>
      <section ref={ref} className={`${bg} py-16 w-full`}>
        <div className={wrapper}>
          <div className="mx-auto max-w-[760px] text-center">
            <h2
              data-reveal
              className={`text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.2] ${t.title}`}
            >
              {title} <span className="text-[#F68B1F]">{highlight}</span>
            </h2>

            {text && (
              <p
                data-reveal
                style={{ "--d": "80ms" }}
                className={`mx-auto mt-5 max-w-[580px] text-sm sm:text-base font-normal leading-relaxed ${t.text}`}
              >
                {text}
              </p>
            )}

            {buttons.length > 0 && (
              <div
                data-reveal
                style={{ "--d": "160ms" }}
                className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
              >
                {buttons.map((b) => {
                  const isDownload =
                    b.label?.toLowerCase().includes("download catalogue") ||
                    b.href === "/catalogue";

                  const className = `inline-flex items-center justify-center gap-2 rounded-lg px-7 py-3.5 text-sm font-medium tracking-wide whitespace-nowrap transition-colors duration-200 ${
                    buttonStyles[b.variant] || buttonStyles.primary
                  }`;

                  if (isDownload) {
                    return (
                      <button
                        key={b.label}
                        type="button"
                        onClick={() => setIsModalOpen(true)}
                        className={`${className} cursor-pointer`}
                      >
                        {b.label}
                      </button>
                    );
                  }

                  return (
                    <Link key={b.label} href={b.href} className={className}>
                      {b.label}
                    </Link>
                  );
                })}
              </div>
            )}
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

export default CtaSection;
