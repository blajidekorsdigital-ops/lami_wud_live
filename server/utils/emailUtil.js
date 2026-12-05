import nodemailer from "nodemailer";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT) || 587,
  secure: Number(process.env.EMAIL_PORT) === 465,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// ------------------------------------------
// HELPERS
// ------------------------------------------

const BRAND = {
  brown: "#3a2624",
  accent: "#f68b1f",
  sandal: "#f6efe6",
};

const LOGO_CID = "lamiwoods-logo";

const assertEmailConfig = () => {
  if (
    !process.env.EMAIL_HOST ||
    !process.env.EMAIL_USER ||
    !process.env.EMAIL_PASS
  ) {
    throw new Error("Email configuration is missing in environment variables");
  }
};

const fromAddress = () =>
  `"Lami Woods" <${process.env.EMAIL_FROM || process.env.EMAIL_USER}>`;

const esc = (value = "") =>
  String(value).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[c]));


const getLogoAttachment = () => {
const logoPath =
  process.env.EMAIL_LOGO_PATH || path.join(__dirname, "../assets/Brand.png");

  if (!fs.existsSync(logoPath)) {
    console.warn("Email logo not found at:", logoPath);
    return null;
  }

  return {
    filename: path.basename(logoPath),
    path: logoPath,
    cid: LOGO_CID,
  };
};

// ------------------------------------------
// OTP EMAIL
// ------------------------------------------

export const sendOtpEmail = async (email, otp) => {
  if (!email || !otp) {
    throw new Error("Email and OTP are required");
  }

  assertEmailConfig();

  const mailOptions = {
    from: fromAddress(),
    to: email,
    subject: "Lami Wuds - Password Reset OTP",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 500px; margin: auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
        <h2 style="color: #333;">Lami Woods</h2>

        <h3>Password Reset Verification</h3>

        <p>You requested to reset your Lami Woods account password.</p>

        <p>Your OTP verification code is:</p>

        <h1 style="letter-spacing: 8px; color: #222;">
          ${esc(otp)}
        </h1>

        <p>This OTP is valid for <strong>5 minutes</strong>.</p>

        <p>Do not share this OTP with anyone.</p>

        <p>If you did not request a password reset, please ignore this email.</p>

        <hr />

        <p style="font-size: 12px; color: #777;">
          This is an automated email from Lami Woods. Please do not reply.
        </p>
      </div>
    `,
  };

  try {
    const result = await transporter.sendMail(mailOptions);

    return {
      success: true,
      messageId: result.messageId,
    };
  } catch (error) {
    console.error("OTP email sending error:", error.message);
    throw new Error("Failed to send OTP email");
  }
};

// ------------------------------------------
// NEW ENQUIRY -> ADMIN NOTIFICATION EMAIL
// ------------------------------------------

export const sendEnquiryNotificationEmail = async (enquiry) => {
  assertEmailConfig();

  const to = process.env.ADMIN_NOTIFY_EMAIL || process.env.EMAIL_USER;

  const rows = [
    ["Full Name", enquiry.fullName],
    ["Phone", enquiry.phoneNumber],
    ["Email", enquiry.emailAddress],
    ["Company", enquiry.companyName],
    ["Product Category", enquiry.productCategory],
    ["Product", enquiry.product],
    ["Thickness", enquiry.preferredThickness],
    ["Colour", enquiry.preferredColour],
    ["Message", enquiry.message],
  ]
    .filter(([, v]) => v)
    .map(
      ([k, v]) => `
        <tr>
          <td style="padding:8px;border-bottom:1px solid #eee;color:#777;width:140px;vertical-align:top;">${esc(k)}</td>
          <td style="padding:8px;border-bottom:1px solid #eee;color:#222;white-space:pre-line;">${esc(v)}</td>
        </tr>`
    )
    .join("");

  const adminLink = process.env.ADMIN_URL
    ? `<p style="margin-top:20px;"><a href="${esc(process.env.ADMIN_URL)}/admin/inquiries" style="background:${BRAND.accent};color:#fff;padding:10px 18px;border-radius:6px;text-decoration:none;font-size:13px;">View in Admin Panel</a></p>`
    : "";

  const subjectName = String(enquiry.fullName || "Customer").replace(/[\r\n]+/g, " ");

  await transporter.sendMail({
    from: fromAddress(),
    to,
    replyTo: enquiry.emailAddress,
    subject: `New Enquiry - ${subjectName}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 560px; margin: auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
        <h2 style="color:${BRAND.brown};margin-top:0;">New Enquiry Received</h2>
        <table style="width:100%;border-collapse:collapse;font-size:14px;">${rows}</table>
        ${adminLink}
             <p style="font-size:12px;color:#777;margin-top:24px;">
          Automated email from Lami Woods. Replying to this email will send your reply directly to the customer.
        </p>
      </div>
    `,
  });
};

// ------------------------------------------
// NEW ENQUIRY -> CUSTOMER CONFIRMATION EMAIL (with logo)
// ------------------------------------------

export const sendEnquiryConfirmationEmail = async (enquiry) => {
  if (!enquiry.emailAddress) return;

  assertEmailConfig();

  const logo = getLogoAttachment();

  const summaryRows = [
    ["Product Category", enquiry.productCategory],
    ["Product", enquiry.product],
    ["Colour", enquiry.preferredColour],
    ["Thickness", enquiry.preferredThickness],
    ["Your Message", enquiry.message],
  ]
    .filter(([, v]) => v)
    .map(
      ([k, v]) => `
        <tr>
          <td style="padding:10px 12px;border-bottom:1px solid #eadfd2;color:#8a7a6a;width:130px;vertical-align:top;font-size:13px;">${esc(k)}</td>
          <td style="padding:10px 12px;border-bottom:1px solid #eadfd2;color:#3a2624;font-size:13px;white-space:pre-line;">${esc(v)}</td>
        </tr>`
    )
    .join("");

  const summaryBlock = summaryRows
    ? `
      <p style="margin:24px 0 8px;font-size:13px;font-weight:bold;color:${BRAND.brown};">Your enquiry summary</p>
      <table width="100%" cellpadding="0" cellspacing="0" style="background:${BRAND.sandal};border-radius:8px;border-collapse:separate;">
        ${summaryRows}
      </table>`
    : "";

  const headerContent = logo
    ? `<img src="cid:${LOGO_CID}" alt="Lami Woods" width="150" style="display:block;margin:0 auto;max-width:150px;height:auto;border:0;" />`
    : `<span style="font-size:22px;font-weight:bold;letter-spacing:3px;color:#ffffff;">LAMI WOODS</span>`;

  const contactLines = [
    process.env.COMPANY_PHONE && `Phone: ${esc(process.env.COMPANY_PHONE)}`,
    process.env.COMPANY_EMAIL && `Email: ${esc(process.env.COMPANY_EMAIL)}`,
    process.env.COMPANY_WEBSITE && `Web: ${esc(process.env.COMPANY_WEBSITE)}`,
  ]
    .filter(Boolean)
    .join("<br/>");

  const firstName = String(enquiry.fullName || "there").trim().split(" ")[0];

  await transporter.sendMail({
    from: fromAddress(),
    to: enquiry.emailAddress,
    replyTo: process.env.ADMIN_NOTIFY_EMAIL || process.env.EMAIL_USER,
    subject: "We received your enquiry - Lami Woods",
    attachments: logo ? [logo] : [],
    html: `
      <div style="background:#f3ede4;padding:24px 12px;font-family:Arial,Helvetica,sans-serif;">
        <table align="center" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e6d8c6;">
          <tr>
            <td align="center" style="background:${BRAND.brown};padding:28px 20px;">
              ${headerContent}
            </td>
          </tr>
          <tr>
            <td style="padding:28px 28px 8px;">
              <h2 style="margin:0 0 12px;font-size:20px;color:${BRAND.brown};">Thank you, ${esc(firstName)}!</h2>
              <p style="margin:0;font-size:14px;line-height:1.7;color:#444;">
                We have received your enquiry${
                  enquiry.product ? ` about <b>${esc(enquiry.product)}</b>` : ""
                }. Our team will review the details and contact you shortly.
              </p>
              ${summaryBlock}
            </td>
          </tr>
          <tr>
            <td style="padding:8px 28px 28px;">
              <p style="margin:20px 0 0;font-size:13px;line-height:1.7;color:#444;">
                Regards,<br/><b style="color:${BRAND.brown};">Lami Woods Team</b>
              </p>
            </td>
          </tr>
          <tr>
            <td style="background:${BRAND.sandal};padding:16px 28px;font-size:12px;line-height:1.7;color:#8a7a6a;text-align:center;">
              ${contactLines ? `${contactLines}<br/>` : ""}
              This is an automated confirmation. You can reply to this email if you need help.
            </td>
          </tr>
        </table>
      </div>
    `,
  });
};
