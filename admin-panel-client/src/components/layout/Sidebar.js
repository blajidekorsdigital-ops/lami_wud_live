"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  Inbox,
  Archive,
  BarChart3,
  Layers,
  Tags,
  Package,
  LogOut,
  X,
} from "lucide-react";
import LamiLogo from "@/assets/Logo.svg";
import ConfirmDialog from "@/components/common/ConfirmDialog";
import { clearSession } from "@/services/authService";

const menu = [
  { label: "Inquiry Management", href: "/admin/inquiries", icon: Inbox },
  { label: "Gallery", href: "/admin/gallery", icon: Archive },
  { label: "Blog", href: "/admin/blogs", icon: BarChart3 },
  { label: "Decor Designs", href: "/admin/decor-designs", icon: Layers },
  { label: "Category", href: "/admin/categories", icon: Tags },
  { label: "Products", href: "/admin/products", icon: Package },
];

export default function Sidebar({ open, collapsed, onClose }) {
  const pathname = usePathname();
  const router = useRouter();
  const [confirmLogout, setConfirmLogout] = useState(false);

  useEffect(() => {
    if (!open || confirmLogout) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, confirmLogout, onClose]);

  useEffect(() => {
    if (!confirmLogout) return;
    const onKey = (e) => e.key === "Escape" && setConfirmLogout(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [confirmLogout]);

  const handleLogout = () => {
    clearSession();
    setConfirmLogout(false);
    onClose();
    router.replace("/login");
  };

  const hideWhenCollapsed = collapsed ? "lg:hidden" : "";

  return (
    <>
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[260px] max-w-[85vw] flex-col bg-brand-dark transition-all duration-300 lg:static lg:max-w-none lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        } ${collapsed ? "lg:w-[76px]" : "lg:w-[230px]"}`}
      >
        <div
          className={`flex h-[64px] shrink-0 items-center justify-between px-5 ${
            collapsed ? "lg:justify-center lg:px-2" : ""
          }`}
        >
          <Image
            src={LamiLogo}
            alt="Lami Wud"
            className={`h-9 w-auto ${hideWhenCollapsed}`}
            priority
          />
          <span
            className={`hidden h-9 w-9 items-center justify-center rounded-lg bg-brand text-base font-bold text-white ${
              collapsed ? "lg:flex" : ""
            }`}
          >
            L
          </span>
          <button
            onClick={onClose}
            className="rounded-md p-1 text-white hover:bg-white/10 lg:hidden"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex flex-1 flex-col gap-2 overflow-y-auto px-3 pt-3">
          {menu.map(({ label, href, icon: Icon }) => {
            const active = pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                onClick={onClose}
                title={collapsed ? label : undefined}
                className={`flex items-center gap-3 rounded-md px-4 py-3 text-[13px] font-medium transition-colors ${
                  collapsed ? "lg:justify-center lg:px-0" : ""
                } ${
                  active
                    ? "bg-brand text-white"
                    : "text-white/90 hover:bg-white/10"
                }`}
              >
                <Icon size={17} className="shrink-0" />
                <span className={`truncate ${hideWhenCollapsed}`}>{label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="shrink-0 border-t border-white/10 px-5 py-4">
          <button
            onClick={() => setConfirmLogout(true)}
            title={collapsed ? "Logout" : undefined}
            className={`flex w-full items-center gap-3 text-[13px] text-white/60 transition-colors hover:text-white ${
              collapsed ? "lg:justify-center" : ""
            }`}
          >
            <LogOut size={17} className="shrink-0" />
            <span className={hideWhenCollapsed}>Logout</span>
          </button>
        </div>
      </aside>

      {confirmLogout && (
        <ConfirmDialog
          title="Logout?"
          message="Are you sure you want to logout from the admin panel?"
          confirmLabel="Logout"
          onConfirm={handleLogout}
          onCancel={() => setConfirmLogout(false)}
        />
      )}
    </>
  );
}