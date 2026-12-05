"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import LamiLogo from "@/assets/Logo.svg";
const columns = [
  {
    title: "Products",
    links: [
      { label: "MDF Boards", href: "/products/mdf" },
      { label: "Particle Boards", href: "/products/particle-board" },
      { label: "HMR Boards", href: "/products/hmr" },
      { label: "HDHMR Boards", href: "/products/hdhmr" },
      { label: "Decor Collection", href: "/decors" },
    ],
  },
  {
    title: "Applications",
    links: [
      {
        label: "Residential Interiors",
        href: "/applications",
      },
      { label: "Modular Kitchens", href: "/applications" },
      { label: "Wardrobes", href: "/applications" },
      { label: "Office Furniture", href: "/applications" },
      { label: "Commercial Spaces", href: "/applications" },
    ],
  },
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about-us" },
      { label: "Products", href: "/products" },
      // { label: "Manufacturing", href: "/manufacturing" },
      { label: "Applications", href: "/applications" },
      { label: "Gallery", href: "/gallery" },
      { label: "Blog", href: "/blog" },
      { label: "Contact Us", href: "/contact-us" },
    ],
  },
];

const socials = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/balajidekors/",
    path: "M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm0 2a3 3 0 00-3 3v10a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3H7zm5 3a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6zm5.5-3.5a1.25 1.25 0 110 2.5 1.25 1.25 0 010-2.5z",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/balajidekorsofficial",
    path: "M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8h3.4z",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@Lamiwud_Prelam",
    path: "M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.96A29 29 0 0023 12a29 29 0 00-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z",
  },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#3A2624] text-gray-300 w-full">
      <div className="max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto px-3 sm:px-3 lg:px-4 xl:px-10 pt-12 md:pt-16 pb-6">
        {/* Main grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr] gap-x-8 gap-y-10 pb-12">
          {/* Brand + newsletter */}
          <div className="sm:col-span-2 lg:col-span-1 space-y-5 max-w-sm">
            <Link href="/" className="inline-block">
              <Image
                src={LamiLogo}
                alt="Lami Wud - 100% Wood Base Prelam"
                className="h-12 md:h-14 w-auto object-contain"
              />
            </Link>

            <p className="text-sm font-regular leading-relaxed text-[#FFFFFF8C]">
              Premium prelaminated board solutions for modern furniture,
              interiors, and commercial spaces.
            </p>

            {/* <div className="space-y-2.5">
              <label
                htmlFor="footer-email"
                className="block text-sm font-semibold text-[#FFFFFFB2]"
              >
                Subscribe for updates
              </label>
              <form
                onSubmit={(e) => e.preventDefault()}
                className="flex items-stretch gap-2"
              >
                <input
                  id="footer-email"
                  type="email"
                  placeholder="your@email.com"
                  className="min-w-0 flex-1 bg-white/10 text-sm text-white placeholder:text-gray-400 px-4 py-2.5 rounded-lg outline-none border border-white/15 focus:border-[#F28C28] transition-colors"
                />
                <button
                  type="submit"
                  className="bg-[#F68B1F]/90 hover:bg-[#F68B1F] text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors"
                >
                  Go
                </button>
              </form>
            </div> */}

            <div className="flex items-center gap-3 pt-1">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-10 h-10 rounded-lg border border-[#FFFFFF26] flex items-center justify-center text-gray-300 hover:bg-[#F28C28] hover:border-[#F28C28] hover:text-white transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d={s.path} />
                    {s.extra}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.title} className="space-y-5">
              <p className="text-white font-semibold text-base tracking-wide">
                {col.title}
              </p>
              <ul className="space-y-3 text-sm">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-[#FFFFFF80] hover:text-[#F28C28] text-sm font-regular transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#FFFFFF1A] pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-[#FFFFFF66] text-center sm:text-left">
          <p>
            © {currentYear} LAMIWUD. All rights reserved. 100% Woodbase Prelam
            Boards | Chennai, Tamil Nadu | Developed by{" "}
            <Link
              href="https://www.digida.in/"
              target="_blank"
              className="text-[#F68B1F]/80 hover:text-[#F68B1F] transition-colors"
            >
              DIGIDA
            </Link>
          </p>
          {/* <div className="flex items-center gap-2">
            <span className="text-[#F68B1F] font-medium">English</span>
            <span>|</span>
            <span className="cursor-pointer hover:text-white" aria-hidden>
              🌐
            </span>
          </div> */}

          <div className="flex flex-wrap items-center justify-center gap-2">
            <Link
              href="/terms-and-conditions"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Terms & Conditions
            </Link>

            <span>|</span>

            <Link
              href="/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>

            {/* <span>|</span> */}

            {/* <span className="text-[#F68B1F] font-medium">English</span>

            <span>|</span>

            <span className="cursor-pointer hover:text-white" aria-hidden>
              🌐
            </span> */}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
