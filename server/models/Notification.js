import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
  {
    type: { type: String, default: "enquiry:new" },
    refId: { type: mongoose.Schema.Types.ObjectId, default: null }, // enquiry id
    title: { type: String, required: true },
    message: { type: String, default: "" },
    isRead: { type: Boolean, default: false },
  },
  { timestamps: true }
);

notificationSchema.index({ createdAt: -1 });

const Notification = mongoose.model("Notification", notificationSchema);
export default Notification;