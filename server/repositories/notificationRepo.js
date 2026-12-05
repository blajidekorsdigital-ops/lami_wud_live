import Notification from "../models/Notification.js";

export const createNotificationRepo = (data) => Notification.create(data);

export const getRecentNotificationsRepo = (limit = 30) =>
  Notification.find().sort({ createdAt: -1 }).limit(limit).lean();

export const countUnreadRepo = () => Notification.countDocuments({ isRead: false });

export const markReadRepo = (id) =>
  Notification.findByIdAndUpdate(id, { isRead: true }, { new: true }).lean();

export const markAllReadRepo = () =>
  Notification.updateMany({ isRead: false }, { isRead: true });

export const clearAllRepo = () => Notification.deleteMany({});