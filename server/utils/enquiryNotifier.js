// import { emitToAdmins } from "../config/socket.js";
// import { sendEnquiryNotificationEmail } from "./emailUtil.js";

// export const notifyNewEnquiry = (enquiry) => {
//   // 1) real-time notification (admin panel bell)
//   try {
//     emitToAdmins("enquiry:new", {
//       id: String(enquiry._id),
//       fullName: enquiry.fullName,
//       product: enquiry.product,
//       productCategory: enquiry.productCategory,
//       createdAt: enquiry.createdAt,
//     });
//   } catch (error) {
//     console.error("Socket notify error:", error.message);
//   }

//   sendEnquiryNotificationEmail(enquiry).catch((error) =>
//     console.error("Enquiry email error:", error.message)
//   );
// };


// import { emitToAdmins } from "../config/socket.js";
// import { sendEnquiryNotificationEmail } from "./emailUtil.js";
// import * as notificationRepo from "../repositories/notificationRepo.js";
// import { toClient } from "../services/notificationService.js";

// export const notifyNewEnquiry = async (enquiry) => {
//   // 1) DB la save (source of truth) -> 2) socket la instant push
//   try {
//     const n = await notificationRepo.createNotificationRepo({
//       type: "enquiry:new",
//       refId: enquiry._id,
//       title: "New inquiry received",
//       message: `${enquiry.fullName} enquired about ${
//         enquiry.product || enquiry.productCategory || "your products"
//       }`,
//     });

//     emitToAdmins("notification:new", toClient(n));
//   } catch (error) {
//     console.error("Notification error:", error.message);
//   }

//   sendEnquiryNotificationEmail(enquiry).catch((error) =>
//     console.error("Enquiry email error:", error.message)
//   );
// };







import { emitToAdmins } from "../config/socket.js";
import {
  sendEnquiryNotificationEmail,
  sendEnquiryConfirmationEmail,
} from "./emailUtil.js";
import * as notificationRepo from "../repositories/notificationRepo.js";
import { toClient } from "../services/notificationService.js";

export const notifyNewEnquiry = async (enquiry) => {
  try {
    const n = await notificationRepo.createNotificationRepo({
      type: "enquiry:new",
      refId: enquiry._id,
      title: "New inquiry received",
      message: `${enquiry.fullName} enquired about ${
        enquiry.product || enquiry.productCategory || "your products"
      }`,
    });

    emitToAdmins("notification:new", toClient(n));
  } catch (error) {
    console.error("Notification error:", error.message);
  }

  const [owner, customer] = await Promise.allSettled([
    sendEnquiryNotificationEmail(enquiry),
    sendEnquiryConfirmationEmail(enquiry),
  ]);

  if (owner.status === "rejected")
    console.error("Owner mail error:", owner.reason?.message);
  if (customer.status === "rejected")
    console.error("Customer mail error:", customer.reason?.message);
};