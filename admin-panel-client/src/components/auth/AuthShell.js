"use client";
import React from "react";
import Image from "next/image";
import LamiLogo from "@/assets/Logo.svg";

export default function AuthShell({ children }) {
  return (
    <div className="flex min-h-dvh bg-surface">
      {/* Left brand panel (desktop) */}
      <div className="hidden w-1/2 flex-col justify-between bg-brand-dark px-12 py-10 lg:flex">
        <div>
          <Image
            src={LamiLogo}
            alt="Lami Wud"
            className="h-12 w-auto object-contain"
            priority
          />
        </div>

        <div>
          <h2 className="text-4xl font-semibold leading-tight text-white">
            Manage your <span className="text-brand">inquiries,</span>
            <br />
            gallery &amp; blogs.
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
            One place to handle everything for Lami Wud. Sign in to continue.
          </p>
        </div>

        <p className="text-xs text-white/40">
          © {new Date().getFullYear()} Lami Wud
        </p>
      </div>

      {/* Form side */}
      <div className="flex flex-1 items-center justify-center p-4 sm:p-6">
        <div className="w-full max-w-[420px]">
          <div className="mb-6 flex justify-center rounded-xl bg-brand-dark py-5 lg:hidden">
            <Image
              src={LamiLogo}
              alt="Lami Wud"
              className="h-10 w-auto object-contain"
              priority
            />
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}