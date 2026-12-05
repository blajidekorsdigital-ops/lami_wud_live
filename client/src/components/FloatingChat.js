"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Phone, MessageSquareText, X, MessageSquare } from "lucide-react";

// ---- Edit these ----
const PHONE_DIGITS = "919789911811"; // country code + number (no +, no spaces)
const PHONE_TEL = "+919789911811";
const WHATSAPP_MESSAGE = `Hi Lamiwud Team,

I'm contacting you through your website and I'm interested in your plywood products.

Please share the available designs, thickness options, pricing, and other details.

Thank you.`;
// --------------------

const WhatsAppIcon = ({ size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.42h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.23-.17-.48-.29Z" />
  </svg>
);

const FloatingChat = () => {
  const [open, setOpen] = useState(false);
  const [isFooterVisible, setIsFooterVisible] = useState(false);
  const boxRef = useRef(null);

  // Hide when footer is in view
  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsFooterVisible(entry.isIntersecting);
        if (entry.isIntersecting) setOpen(false);
      },
      { threshold: 0.05 },
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  // Close on outside click / Escape
  useEffect(() => {
    if (!open) return;
    const onClick = (e) => {
      if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const actions = [
    {
      label: "Chat on WhatsApp",
      href: `https://wa.me/${PHONE_DIGITS}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
      external: true,
      icon: <WhatsAppIcon size={20} />,
      bg: "bg-[#25D366]",
    },
    {
      label: "Call Us",
      href: `tel:${PHONE_TEL}`,
      icon: <Phone size={18} strokeWidth={2} />,
      bg: "bg-[#F68B1F]",
    },
    {
      label: "Send Enquiry",
      href: "/contact-us",
      internal: true,
      icon: <MessageSquareText size={19} strokeWidth={2} />,
      bg: "bg-[#5A302F]",
    },
  ];

  const pillCls =
    "flex items-center justify-center rounded-full bg-white p-1.5 shadow-lg ring-1 ring-black/5 transition-transform duration-200 hover:scale-[1.03]";

  return (
    <div
      ref={boxRef}
      className={`fixed bottom-5 right-4 sm:bottom-8 lg:right-6 z-50 flex flex-col items-end gap-3 transition-all duration-500 ease-out ${
        isFooterVisible
          ? "translate-y-10 opacity-0 pointer-events-none"
          : "translate-y-0 opacity-100"
      }`}
    >
      {/* Action pills */}
      <ul className="flex flex-col items-end gap-3">
        {actions.map((a, i) => {
          const inner = (
            <span
              className={`flex h-10 w-10 items-center justify-center rounded-full text-white ${a.bg}`}
            >
              {a.icon}
            </span>
          );

          return (
            <li
              key={a.label}
              style={{
                transitionDelay: open
                  ? `${i * 60}ms`
                  : `${(actions.length - 1 - i) * 40}ms`,
              }}
              className={`transition-all duration-300 ease-out ${
                open
                  ? "translate-y-0 scale-100 opacity-100"
                  : "pointer-events-none translate-y-4 scale-90 opacity-0"
              }`}
            >
              {a.internal ? (
                <Link
                  href={a.href}
                  onClick={() => setOpen(false)}
                  className={pillCls}
                  tabIndex={open ? 0 : -1}
                >
                  {inner}
                </Link>
              ) : (
                <a
                  href={a.href}
                  target={a.external ? "_blank" : undefined}
                  rel={a.external ? "noopener noreferrer" : undefined}
                  onClick={() => setOpen(false)}
                  className={pillCls}
                  tabIndex={open ? 0 : -1}
                >
                  {inner}
                </a>
              )}
            </li>
          );
        })}
      </ul>

      {/* Main toggle */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close contact options" : "Open contact options"}
        aria-expanded={open}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#F68B1F] text-white shadow-xl transition-all duration-300 hover:scale-105"
      >
        {!open && (
          <span className="pointer-events-none absolute inset-0 animate-ping rounded-full bg-[#F68B1F]/30" />
        )}
        <MessageSquare
          size={24}
          strokeWidth={1.8}
          className={`absolute transition-all duration-300 ${
            open
              ? "rotate-90 scale-0 opacity-0"
              : "rotate-0 scale-100 opacity-100"
          }`}
        />
        <X
          size={24}
          strokeWidth={2}
          className={`absolute transition-all duration-300 ${
            open
              ? "rotate-0 scale-100 opacity-100"
              : "-rotate-90 scale-0 opacity-0"
          }`}
        />
      </button>
    </div>
  );
};

export default FloatingChat;
