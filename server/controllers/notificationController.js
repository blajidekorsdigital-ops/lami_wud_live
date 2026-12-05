import * as service from "../services/notificationService.js";

export const getNotificationsController = async (req, res) => {
  try {
    const data = await service.getNotificationsService();
    return res.status(200).json({ success: true, message: "Notifications fetched", data });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const markReadController = async (req, res) => {
  try {
    const data = await service.markReadService(req.params.id);
    return res.status(200).json({ success: true, message: "Marked as read", data });
  } catch (error) {
    return res.status(404).json({ success: false, message: error.message });
  }
};

export const markAllReadController = async (req, res) => {
  try {
    await service.markAllReadService();
    return res.status(200).json({ success: true, message: "All marked as read" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const clearAllController = async (req, res) => {
  try {
    await service.clearAllService();
    return res.status(200).json({ success: true, message: "Notifications cleared" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};