"use client";
import React, { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Menu, Bell, ChevronDown, LogOut } from "lucide-react";
import ConfirmDialog from "@/components/common/ConfirmDialog";
import { useNotifications } from "@/context/NotificationContext";
import { clearSession } from "@/services/authService";

const titles = {
  "/admin/inquiries": "Inquiry Management",
  "/admin/gallery": "Gallery Management",
  "/admin/blogs": "Blog Management",
  "/admin/decor-designs": "Decor Designs",
};

const subscribe = () => () => {};

export default function Topbar({ onMenu }) {
  const pathname = usePathname();
  const router = useRouter();
  const userBoxRef = useRef(null);

  const [userMenu, setUserMenu] = useState(false);
  const [confirmLogout, setConfirmLogout] = useState(false);

 
  const { unread, toggleDrawer } = useNotifications();

  // logged-in user (localStorage). server render la null
  const rawUser = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem("user"),
    () => null
  );
  const user = useMemo(() => {
    try {
      return rawUser ? JSON.parse(rawUser) : null;
    } catch {
      return null;
    }
  }, [rawUser]);

  const username = user?.username || "admin";
  const displayName = username.charAt(0).toUpperCase() + username.slice(1);
  const initials = username.slice(0, 2).toUpperCase();
  const email = user?.email || "";

  const title =
    Object.entries(titles).find(([path]) => pathname.startsWith(path))?.[1] ||
    "Admin";

  // click outside / Esc => user menu close
  useEffect(() => {
    if (!userMenu) return;
    const onDown = (e) => {
      if (!userBoxRef.current?.contains(e.target)) setUserMenu(false);
    };
    const onKey = (e) => e.key === "Escape" && setUserMenu(false);
    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [userMenu]);

  // Esc => logout dialog close
  useEffect(() => {
    if (!confirmLogout) return;
    const onKey = (e) => e.key === "Escape" && setConfirmLogout(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [confirmLogout]);

  const askLogout = () => {
    setUserMenu(false);
    setConfirmLogout(true);
  };

  const handleLogout = () => {
    clearSession();
    localStorage.removeItem("admin_notifications");
    setConfirmLogout(false);
    router.replace("/login");
  };

  return (
    <>
      <header className="relative z-30 flex h-14 shrink-0 items-center justify-between gap-2 border-b border-line bg-white px-3 sm:h-[64px] sm:gap-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <button
            onClick={onMenu}
            aria-label="Toggle menu"
            className="shrink-0 rounded-md p-1.5 text-[#444] hover:bg-surface"
          >
            <Menu size={18} />
          </button>
          <h1 className="truncate text-xs font-medium text-[#222] sm:text-sm">
            {title}
          </h1>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-5">
          {/* Notifications bell => right side drawer */}
          <button
            onClick={() => {
              setUserMenu(false);
              toggleDrawer();
            }}
            aria-label={`Notifications${unread ? `, ${unread} unread` : ""}`}
            className="relative rounded-md p-1.5 hover:bg-surface"
          >
            <Bell size={16} className="text-[#444]" />
            {unread > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand px-1 text-[9px] font-semibold text-white">
                {unread > 9 ? "9+" : unread}
              </span>
            )}
          </button>

          {/* User menu */}
          <div ref={userBoxRef} className="relative border-l border-line pl-2 sm:pl-5">
            <button
              onClick={() => setUserMenu((v) => !v)}
              aria-haspopup="menu"
              aria-expanded={userMenu}
              className="flex items-center gap-1.5 sm:gap-2"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-dark text-[10px] font-semibold text-white">
                {initials}
              </span>
              <span className="hidden max-w-[110px] truncate text-[11px] font-medium sm:block">
                {displayName}
              </span>
              <ChevronDown
                size={12}
                className={`transition-transform ${userMenu ? "rotate-180" : ""}`}
              />
            </button>

            {userMenu && (
              <div
                role="menu"
                className="absolute right-0 top-full mt-3 w-52 overflow-hidden rounded-lg border border-line bg-white shadow-lg"
              >
                <div className="border-b border-line px-4 py-3">
                  <p className="truncate text-xs font-semibold text-[#222]">{displayName}</p>
                  <p className="truncate text-[10px] text-[#00000099]">{email}</p>
                </div>
                <button
                  role="menuitem"
                  onClick={askLogout}
                  className="flex w-full items-center gap-2 px-4 py-2.5 text-xs text-red-500 hover:bg-red-50"
                >
                  <LogOut size={14} /> Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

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