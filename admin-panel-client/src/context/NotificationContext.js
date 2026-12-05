"use client";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useRouter } from "next/navigation";
import { X, Bell, CheckCheck, Trash2 } from "lucide-react";
import { createSocket } from "@/lib/socket";
import api from "@/lib/apiClient";
import SummaryApi, { buildUrl } from "@/constants/SummaryApi";
import ConfirmDialog from "@/components/common/ConfirmDialog";

const NotificationContext = createContext(null);

const MAX_ITEMS = 30;
const AUTO_OPEN_ON_NEW = false;

// "5m ago" maadhiri
const timeAgo = (date) => {
  const diff = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
  if (diff < 60) return "Just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return new Date(date).toLocaleDateString();
};

export function NotificationProvider({ children }) {
  const router = useRouter();
  const [items, setItems] = useState([]);
  const [enquiryTick, setEnquiryTick] = useState(0);
  const [connected, setConnected] = useState(false);
  const [open, setOpen] = useState(false); // drawer open / close
  const [confirmClear, setConfirmClear] = useState(false);

  const openDrawer = useCallback(() => setOpen(true), []);
  const closeDrawer = useCallback(() => setOpen(false), []);
  const toggleDrawer = useCallback(() => setOpen((o) => !o), []);

  // Event callbacks (reconnect, error fallback) ku
  const fetchNotifications = useCallback(async () => {
    try {
      const { url, method } = SummaryApi.getNotifications;
      const res = await api({ url, method });
      setItems(res.data.data.items || []);
    } catch (err) {
      console.error("Failed to load notifications:", err?.message);
    }
  }, []);

  // Mount la DB la irundhu list load
  useEffect(() => {
    let cancelled = false;
    const { url, method } = SummaryApi.getNotifications;

    api({ url, method })
      .then((res) => {
        if (!cancelled) setItems(res.data.data.items || []);
      })
      .catch((err) => {
        console.error("Failed to load notifications:", err?.message);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // Esc press panna drawer close (confirm dialog open ah irundha skip)
  useEffect(() => {
    if (!open || confirmClear) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, confirmClear]);

  // socket connect
  useEffect(() => {
    const socket = createSocket();

    socket.on("connect", () => setConnected(true));
    socket.on("disconnect", () => setConnected(false));

    socket.io.on("reconnect", () => {
      fetchNotifications();
      setEnquiryTick((t) => t + 1);
    });

    socket.on("notification:new", (n) => {
      setItems((prev) =>
        prev.some((x) => x.id === n.id) ? prev : [n, ...prev].slice(0, MAX_ITEMS)
      );
      if (n.type === "enquiry:new") setEnquiryTick((t) => t + 1);
      if (AUTO_OPEN_ON_NEW) setOpen(true);
    });

    return () => {
      socket.disconnect();
    };
  }, [fetchNotifications]);

  // optimistic update + API
  const markAllRead = useCallback(async () => {
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));
    try {
      const { url, method } = SummaryApi.markAllNotificationsRead;
      await api({ url, method });
    } catch {
      fetchNotifications();
    }
  }, [fetchNotifications]);

  const markRead = useCallback(
    async (id) => {
      setItems((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
      try {
        const { url, method } = buildUrl(SummaryApi.markNotificationRead, { id });
        await api({ url, method });
      } catch {
        fetchNotifications();
      }
    },
    [fetchNotifications]
  );

  // actual clear logic (confirm pannitu dhaan call aagum)
  const clearAll = useCallback(async () => {
    setItems([]);
    setConfirmClear(false);
    try {
      const { url, method } = SummaryApi.clearNotifications;
      await api({ url, method });
    } catch {
      fetchNotifications();
    }
  }, [fetchNotifications]);

  // "Clear all" button idha call pannum, confirm dialog open pannum
  const askClearAll = useCallback(() => setConfirmClear(true), []);

  const unread = items.filter((n) => !n.read).length;

  const handleItemClick = (n) => {
    if (!n.read) markRead(n.id);
    setOpen(false);
    if (n.type === "enquiry:new") {
      router.push(
        n.refId
          ? `/admin/inquiries?open=${encodeURIComponent(n.refId)}`
          : "/admin/inquiries"
      );
    }
  };

  const value = useMemo(
    () => ({
      items,
      unread: items.filter((n) => !n.read).length,
      connected,
      enquiryTick,
      open,
      openDrawer,
      closeDrawer,
      toggleDrawer,
      markAllRead,
      markRead,
      clearAll,
    }),
    [
      items,
      connected,
      enquiryTick,
      open,
      openDrawer,
      closeDrawer,
      toggleDrawer,
      markAllRead,
      markRead,
      clearAll,
    ]
  );

  return (
    <NotificationContext.Provider value={value}>
      {children}

      {/* backdrop */}
      <div
        onClick={closeDrawer}
        aria-hidden="true"
        className={`fixed inset-0 z-[90] bg-black/30 transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* side drawer */}
      <aside
        role="dialog"
        aria-label="Notifications"
        aria-hidden={!open}
        className={`fixed right-0 top-0 z-[100] flex h-dvh w-full max-w-[380px] flex-col border-l border-line bg-white shadow-2xl transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* header */}
        <div className="flex items-center justify-between border-b border-line px-4 py-3.5">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand/10 text-brand">
              <Bell size={15} />
            </span>
            <div>
              <h2 className="text-sm font-semibold text-[#222]">Notifications</h2>
              <p className="text-[11px] text-[#00000099]">
                {unread > 0 ? `${unread} unread` : "All caught up"}
              </p>
            </div>
          </div>
          <button
            onClick={closeDrawer}
            aria-label="Close"
            className="rounded-md p-1.5 text-[#00000066] hover:bg-black/5 hover:text-[#222]"
          >
            <X size={16} />
          </button>
        </div>

        {/* actions */}
        {items.length > 0 && (
          <div className="flex items-center justify-between border-b border-line px-4 py-2">
            <button
              onClick={markAllRead}
              disabled={unread === 0}
              className="flex items-center gap-1.5 text-xs font-medium text-brand disabled:opacity-40"
            >
              <CheckCheck size={14} /> Mark all as read
            </button>
            <button
              onClick={askClearAll}
              className="flex items-center gap-1.5 text-xs font-medium text-[#00000099] hover:text-red-600"
            >
              <Trash2 size={14} /> Clear all
            </button>
          </div>
        )}

        {/* list */}
        <div className="flex-1 overflow-y-auto">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-2 px-6 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-black/5 text-[#00000066]">
                <Bell size={20} />
              </span>
              <p className="text-sm font-medium text-[#222]">No notifications</p>
              <p className="text-xs text-[#00000099]">
                New inquiries will appear here.
              </p>
            </div>
          ) : (
            <ul>
              {items.map((n) => (
                <li key={n.id}>
                  <button
                    onClick={() => handleItemClick(n)}
                    className={`flex w-full items-start gap-3 border-b border-line px-4 py-3 text-left transition-colors hover:bg-black/[0.03] ${
                      n.read ? "" : "bg-brand/5"
                    }`}
                  >
                    <span
                      className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                        n.read ? "bg-transparent" : "bg-brand"
                      }`}
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-semibold text-[#222]">
                        {n.title}
                      </span>
                      <span className="mt-0.5 line-clamp-2 block text-[11px] text-[#00000099]">
                        {n.message}
                      </span>
                      <span className="mt-1 block text-[10px] text-[#00000066]">
                        {timeAgo(n.createdAt)}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>

      {confirmClear && (
        <ConfirmDialog
          title="Clear all notifications?"
          message="This will remove every notification from the list. This action cannot be undone."
          confirmLabel="Clear All"
          onConfirm={clearAll}
          onCancel={() => setConfirmClear(false)}
        />
      )}
    </NotificationContext.Provider>
  );
}

export const useNotifications = () => {
  const ctx = useContext(NotificationContext);
  if (!ctx) throw new Error("useNotifications must be used inside NotificationProvider");
  return ctx;
};