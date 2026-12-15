"use client";
import React, { useEffect, useRef, useState } from "react";
// import Link from "next/link";
import Image from "next/image";
import {
  BookOpen,
  Clock,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { cloudinary } from "@/assets/Cloudinary";
import EnquiryModal from "@/components/EnquiryModal";
const FactoryImg = cloudinary.contactPage.contactDetails;

const wrapper =
  "max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10";

// ---- Edit contact details here ----
const PHONE_TEL = "+919789911811";
const PHONE_DISPLAY = "+91 97899 11811";
const WHATSAPP_URL = "https://wa.me/919789911811";
const EMAIL = "balajidekors@gmail.com";
// -----------------------------------

const details = [
  {
    icon: MapPin,
    label: "Manufacturing Unit",
    value: "Chennai, Tamil Nadu, India",
    sub: "Production facility & dispatch centre",
  },
  {
    icon: MapPin,
    label: "Office Address",
    value: "77, Koduvelli Village, Redhills High Road",
    sub: "Chennai – 600 055",
  },
  {
    icon: Phone,
    label: "Phone Number",
    value: PHONE_DISPLAY,
    sub: "Monday – Saturday, 9 AM – 6 PM",
  },
  {
    icon: Mail,
    label: "Email Address",
    value: EMAIL,
    sub: "We respond within 1 business day",
  },
  {
    icon: Clock,
    label: "Business Hours",
    value: "Mon – Sat: 9:00 AM – 6:00 PM",
    sub: "Closed Sundays & Public Holidays",
  },
  {
    icon: Globe,
    label: "Supply Network",
    value: "All of Tamil Nadu",
    sub: "Chennai · Coimbatore · Madurai · Salem · Trichy and more",
  },
];

const quick = [
  {
    icon: Phone,
    title: "Call Now",
    sub: PHONE_DISPLAY,
    cta: "Call directly →",
    href: `tel:${PHONE_TEL}`,
  },
  {
    icon: Mail,
    title: "Email Us",
    sub: EMAIL,
    cta: "Send email →",
    href: `mailto:${EMAIL}`,
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    sub: "Quick enquiries",
    cta: "Chat now →",
    href: WHATSAPP_URL,
    external: true,
  },
  {
    icon: BookOpen,
    title: "Catalogue",
    sub: "100+ designs",
    cta: "Download free →",
    href: "/catalogue",
    internal: true,
  },
];

const ContactInfo = () => {
  const ref = useRef(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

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

  const cardCls =
    "block h-full rounded-xl border border-[#E9E4DF] bg-[#F7F5F1] p-4 sm:p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#F68B1F]/40 hover:shadow-md";

  return (
    <>
    <section ref={ref} className="bg-white py-16 w-full">
      <div className={wrapper}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 xl:gap-20 items-start">
          {/* Left */}
          <div>
            <h2
              data-reveal
              className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-[#222222]"
            >
              We&apos;re Here to
              <span className="block text-[#F68B1F]">Help You</span>
            </h2>

            <p
              data-reveal
              style={{ "--d": "80ms" }}
              className="mt-6 max-w-[520px] text-sm sm:text-base font-normal leading-relaxed text-[#00000099]"
            >
              Reach out to us for product enquiries, quotation requests,
              catalogue downloads, customisation options, or any questions about
              LAMIWUD plywood.
            </p>

            <ul data-reveal style={{ "--d": "160ms" }} className="mt-8">
              {details.map((d) => (
                <li
                  key={d.label}
                  className="flex items-start gap-4 border-b border-[#E9E4DF] py-4 last:border-b-0"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FEF0DC]">
                    <d.icon
                      size={18}
                      strokeWidth={1.8}
                      className="text-[#F68B1F]"
                    />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-[#00000080]">
                      {d.label}
                    </p>
                    <p className="mt-1 text-sm sm:text-base font-normal text-[#222222] break-words">
                      {d.value}
                    </p>
                    <p className="mt-0.5 text-xs text-[#00000080]">{d.sub}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Right */}
          <div>
            <div
              data-reveal
              style={{ "--d": "120ms" }}
              className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl"
            >
              <Image
                src={FactoryImg}
                alt="Lami Wud manufacturing facility"
                fill
                sizes="(min-width:1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 min-[480px]:grid-cols-2">
              {quick.map((q, i) => {
                const inner = (
                  <>
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FEF0DC]">
                      <q.icon
                        size={20}
                        strokeWidth={1.8}
                        className="text-[#F68B1F]"
                      />
                    </span>

                    <p className="mt-4 text-sm font-medium text-[#222222]">
                      {q.title}
                    </p>

                    <p className="mt-1 text-[11px] text-[#00000080] break-words">
                      {q.sub}
                    </p>

                    <p className="mt-3 text-[11px] font-semibold text-[#F68B1F]">
                      {q.cta}
                    </p>
                  </>
                );
                return (
                  <div
                    key={q.title}
                    data-reveal
                    style={{ "--d": `${i * 80}ms` }}
                  >
                    {q.internal ? (
                      <button
                        type="button"
                        onClick={() => setIsModalOpen(true)}
                        className={`${cardCls} text-left w-full cursor-pointer`}
                      >
                        {inner}
                      </button>
                    ) : (
                      <a
                        href={q.href}
                        target={q.external ? "_blank" : undefined}
                        rel={q.external ? "noopener noreferrer" : undefined}
                        className={cardCls}
                      >
                        {inner}
                      </a>
                    )}
                  </div>
                );
              })}
            </div>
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

export default ContactInfo;
