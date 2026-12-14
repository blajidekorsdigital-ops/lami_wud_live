"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import LamiLogo from "@/assets/Logo.svg";
import EnquiryModal from "./EnquiryModal";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about-us" },
  { label: "Products", path: "/products" },
  { label: "Applications", path: "/applications" },
  { label: "Decors", path: "/decors" },
  // { label: "Gallery", path: "/gallery" },
  { label: "Blog", path: "/blog" },
  { label: "Contact Us", path: "/contact-us" },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (path) =>
    path === "/" ? pathname === "/" : pathname.startsWith(path);

  return (
    <>
      <header className="bg-white w-full sticky top-0 z-50 shadow-md">
        <div className="max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1220px] 2xl:max-w-[1500px] mx-auto flex items-center justify-between px-3 sm:px-3 lg:px-4 xl:px-10 h-[76px] md:h-[80px]">
          {/* Logo */}
          <Link href="/" className="flex items-center shrink-0">
            <Image
              src={LamiLogo}
              alt="Lami Wud - 100% Wood Base Prelam"
              className="h-12 md:h-14 w-auto object-contain"
              priority
            />
          </Link>

          <nav className="hidden xl:flex items-center gap-4 2xl:gap-8 mx-auto">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.path}
                className={`text-[13px] 2xl:text-sm font-medium tracking-wide whitespace-nowrap transition-colors duration-200 ${
                  isActive(link.path)
                    ? "text-[#F68B1F]"
                    : "text-[#444444] hover:text-[#F68B1F]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right side actions (desktop) */}
          <div className="hidden xl:flex items-center gap-3 2xl:gap-4 shrink-0">
            {/* <div className="flex items-center gap-2 text-sm font-semibold text-gray-800 cursor-pointer">
            <span className="text-[#F68B1F]">EN</span>
            <span className="h-4 w-px bg-gray-400" />
            <Globe className="w-5 h-5 text-gray-700" />
          </div> */}

            <Link
              href="/contact-us"
              className="border border-[#E9E4DF] text-[#5A302F] hover:bg-[#3d2b25] hover:text-white text-sm font-semibold tracking-wide px-5 py-2.5 rounded-lg transition-colors duration-200 whitespace-nowrap"
            >
              Enquiry
            </Link>

            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="bg-[#F68B1F]/90 hover:bg-[#F68B1F] text-white text-sm font-medium tracking-wide px-5 py-2.5 rounded-lg transition-colors duration-200 whitespace-nowrap inline-flex items-center gap-2 cursor-pointer"
            >
              Download Catalogue
            </button>
          </div>

          {/* Mobile / Tablet right side */}
          <div className="flex items-center gap-2 xl:hidden">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="hidden sm:inline-flex items-center gap-2 bg-[#F68B1F] hover:bg-[#F68B1F] text-white text-xs font-medium tracking-wide px-4 py-2 rounded-lg transition-colors duration-200 whitespace-nowrap cursor-pointer"
            >
              Catalogue
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 rounded-md text-gray-800 hover:bg-gray-100 transition-colors duration-200"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Menu */}
        <div
          className={`xl:hidden absolute left-0 top-full w-full rounded-b-2xl overflow-hidden bg-white border-t border-gray-100 shadow-lg transition-all duration-300 ease-in-out ${
            menuOpen
              ? "max-h-[600px] opacity-100 visible"
              : "max-h-0 opacity-0 invisible"
          }`}
        >
          <div className="flex flex-col gap-1 px-6 sm:px-10 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.path}
                onClick={() => setMenuOpen(false)}
                className={`text-sm font-medium tracking-wide text-left px-3 py-3 rounded-lg transition-colors duration-200 ${
                  isActive(link.path)
                    ? "text-[#F28C28] bg-[#F28C28]/10"
                    : "text-gray-800 hover:bg-gray-50"
                }`}
              >
                {link.label}
              </Link>
            ))}

            {/* <div className="flex items-center gap-2 px-3 pt-2 text-sm font-semibold text-gray-800">
            <span className="text-[#F28C28]">EN</span>
            <span className="h-4 w-px bg-gray-300" />
            <Globe className="w-5 h-5 text-gray-700" />
          </div> */}

            <div className="flex flex-col sm:flex-row items-stretch gap-3 mt-3 px-3">
              <Link
                href="/contact-us"
                onClick={() => setMenuOpen(false)}
                className="flex-1 text-center border border-gray-300 text-[#3d2b25] text-sm font-medium tracking-wide px-5 py-3 rounded-lg"
              >
                Enquiry
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  setIsModalOpen(true);
                }}
                className="flex-1 text-center bg-[#F28C28] text-white text-sm font-medium tracking-wide px-5 py-3 rounded-lg inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                Download Catalogue
              </button>
            </div>
          </div>
        </div>
      </header>
      <EnquiryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
};

export default Header;
