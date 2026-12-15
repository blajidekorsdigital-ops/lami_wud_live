"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Lenis from "lenis";
import EnquiryModal from "@/components/EnquiryModal";

const getLenis = () => {
  if (typeof window === "undefined") return null;
  if (!window.__lenis) {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    const raf = (time) => {
      lenis.raf(time);
      window.__lenisRaf = requestAnimationFrame(raf);
    };
    window.__lenisRaf = requestAnimationFrame(raf);
    window.__lenis = lenis;
  }
  return window.__lenis;
};

const renderTitle = (title = "") =>
  title.split("\n").map((line, i) => (
    <span key={i} className="block">
      {line.split(/(\*[^*]+\*)/g).map((part, j) =>
        part.startsWith("*") && part.endsWith("*") ? (
          <span key={j} className="text-[#F68B1F]">
            {part.slice(1, -1)}
          </span>
        ) : (
          <React.Fragment key={j}>{part}</React.Fragment>
        ),
      )}
    </span>
  ));

const Banner = ({
  bgImage,
  tag,
  title,
  description,
  primaryButton,
  secondaryButton,
  height = "h-[450px] sm:h-[520px] lg:h-[600px] xl:h-[650px]",
  overlay = "bg-gradient-to-r from-[#3A2624ED] to-[#99999900]",
}) => {
  const bgRef = useRef(null);
  const contentRef = useRef(null);
  const sectionRef = useRef(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const renderButton = (button, type) => {
    const isDownload =
      button.label?.toLowerCase().includes("download catalogue") ||
      button.href === "/catalogue";

    const className =
      type === "primary"
        ? "text-center bg-[#F68B1F]/90 hover:bg-[#F68B1F] text-white text-sm font-medium tracking-wide px-7 py-3.5 rounded-lg transition-colors duration-200 whitespace-nowrap"
        : "text-center border border-white/30 bg-white/10 backdrop-blur-sm text-white hover:bg-white hover:text-[#3A2624] text-sm font-medium tracking-wide px-7 py-3.5 rounded-lg transition-colors duration-200 whitespace-nowrap";

    if (isDownload) {
      return (
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className={`${className} cursor-pointer`}
        >
          {button.label}
        </button>
      );
    }

    return (
      <Link href={button.href || "#"} className={className}>
        {button.label}
      </Link>
    );
  };

  useEffect(() => {
    const lenis = getLenis();
    if (!lenis) return;

    // Parallax: bg moves slower than scroll, content drifts up & fades slightly
    const onScroll = ({ scroll }) => {
      const section = sectionRef.current;
      if (!section) return;
      const h = section.offsetHeight;
      if (scroll > h) return; // banner out of view

      if (bgRef.current) {
        bgRef.current.style.transform = `translate3d(0, ${scroll * 0.25}px, 0) scale(1.1)`;
      }
      if (contentRef.current) {
        const progress = Math.min(scroll / h, 1);
        contentRef.current.style.transform = `translate3d(0, ${scroll * 0.12}px, 0)`;
        contentRef.current.style.opacity = String(1 - progress * 0.8);
      }
    };

    lenis.on("scroll", onScroll);
    onScroll({ scroll: lenis.scroll || 0 });
    return () => lenis.off("scroll", onScroll);
  }, []);

  return (
    <>
      <section
        ref={sectionRef}
        className={`relative w-full ${height} overflow-hidden flex items-center`}
      >
        {/* Background image (parallax) */}
        <div
          ref={bgRef}
          className="absolute inset-0 will-change-transform"
          style={{ transform: "scale(1.1)" }}
        >
          <Image
            src={bgImage}
            alt={
              typeof title === "string"
                ? title.replace(/[*\n]/g, " ")
                : "Banner"
            }
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>

        {/* Overlay */}
        <div className={`absolute inset-0 ${overlay}`} />

        {/* Content */}
        <div className="relative z-10 w-full">
          <div className="max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10 py-16">
            <div
              ref={contentRef}
              className="max-w-[640px] 2xl:max-w-[720px] will-change-transform"
            >
              {tag && (
                <span className="inline-flex items-center gap-2 border border-[#F68B1F66] bg-[#F68B1F26] text-[#F68B1F] text-[8px] sm:text-xs font-semibold uppercase tracking-wider px-4 py-2 rounded-full mb-6">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F68B1F]" />
                  {tag}
                </span>
              )}

              {title && (
                <h1 className="text-3xl sm:text-3xl md:text-4xl lg:text-6xl font-semibold leading-[1.15] text-white">
                  {renderTitle(title)}
                </h1>
              )}

              {description && (
                <p className="mt-5 md:mt-6 text-sm sm:text-base 2xl:text-lg font-regular leading-relaxed text-[#FFFFFFD1] max-w-[560px]">
                  {description}
                </p>
              )}

              {(primaryButton || secondaryButton) && (
                <div className="mt-8 md:mt-10 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                  {primaryButton && renderButton(primaryButton, "primary")}
                  {secondaryButton &&
                    renderButton(secondaryButton, "secondary")}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
      <EnquiryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
};

export default Banner;
