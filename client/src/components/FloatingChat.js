"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Phone, MessageSquareText } from "lucide-react";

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
  // const [open, setOpen] = useState(true);
  const [isFooterVisible, setIsFooterVisible] = useState(false);
  // Hide when footer is in view
  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsFooterVisible(entry.isIntersecting);
      },
      { threshold: 0.05 },
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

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
    "flex items-center justify-center rounded-full p-1.5 transition-transform duration-200 hover:scale-[1.03]";

  const floatingAnimations = `
  @keyframes chatSlideUp {
    from {
      opacity: 0;
      transform: translateY(25px) scale(0.85);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  @keyframes whatsappPulse {
    0%, 100% {
      box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.35);
    }
    50% {
      box-shadow: 0 0 0 10px rgba(37, 211, 102, 0);
    }
  }

  @keyframes gentleFloat {
    0%, 100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-4px);
    }
  }

  .chat-slide-up {
    animation: chatSlideUp 0.65s ease-out both;
  }

  .chat-whatsapp-pulse {
    animation: whatsappPulse 2.2s ease-in-out infinite;
  }

  .chat-gentle-float {
    animation: gentleFloat 3s ease-in-out infinite;
  }

  .chat-action-hover {
    transition: transform 0.3s ease, filter 0.3s ease;
  }

  .chat-action-hover:hover {
    transform: scale(1.13) rotate(-5deg);
    filter: brightness(1.08);
  }

  @media (prefers-reduced-motion: reduce) {
    .chat-slide-up,
    .chat-whatsapp-pulse,
    .chat-gentle-float {
      animation: none !important;
    }
    .chat-action-hover {
      transition: none;
    }
  }
`;

  return (
    <>
      <style>{floatingAnimations}</style>

      <div
        className={`fixed bottom-5 right-4 sm:bottom-8 lg:right-6 z-50 flex flex-col items-end gap-3 transition-all duration-500 ease-out ${
          isFooterVisible
            ? "translate-y-10 opacity-0 pointer-events-none"
            : "translate-y-0 opacity-100"
        }`}
      >
        {/* Action pills */}
        {/* Action pills */}
        <ul className="flex flex-col items-end gap-3">
          {actions.map((a) => {
            const inner = (
              <span
                className={`flex h-10 w-10 items-center justify-center rounded-full text-white shadow-lg chat-action-hover ${
                  a.bg
                } ${
                  a.label === "Chat on WhatsApp"
                    ? "chat-whatsapp-pulse"
                    : "chat-gentle-float"
                }`}
              >
                {a.icon}
              </span>
            );

            return (
              <li
                key={a.label}
                className="chat-slide-up"
                style={{
                  animationDelay: `${actions.indexOf(a) * 0.15}s`,
                }}
              >
                {a.internal ? (
                  <Link href={a.href} className={pillCls}>
                    {inner}
                  </Link>
                ) : (
                  <a
                    href={a.href}
                    target={a.external ? "_blank" : undefined}
                    rel={a.external ? "noopener noreferrer" : undefined}
                    className={pillCls}
                  >
                    {inner}
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
};

export default FloatingChat;
