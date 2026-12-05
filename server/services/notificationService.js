import * as repo from "../repositories/notificationRepo.js";

// DB doc -> frontend shape (socket payload-um idhe shape)
export const toClient = (n) => ({
  id: String(n._id),
  type: n.type,
  refId: n.refId ? String(n.refId) : null,
  title: n.title,
  message: n.message,
  createdAt: n.createdAt,
  read: n.isRead,
});

export const getNotificationsService = async () => {
  const [items, unread] = await Promise.all([
    repo.getRecentNotificationsRepo(30),
    repo.countUnreadRepo(),
  ]);
  return { items: items.map(toClient), unread };
};

export const markReadService = async (id) => {
  if (!id) throw new Error("Notification ID is required");
  const n = await repo.markReadRepo(id);
  if (!n) throw new Error("Notification not found");
  return toClient(n);
};

export const markAllReadService = () => repo.markAllReadRepo();

export const clearAllService = () => repo.clearAllRepo();