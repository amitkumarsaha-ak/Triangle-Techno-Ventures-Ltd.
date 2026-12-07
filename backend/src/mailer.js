const nodemailer = require("nodemailer");

function isSmtpConfigured() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
}

function createTransporter() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

async function sendCompanyEmail({ subject, replyTo, text, html }) {
  const to = process.env.COMPANY_EMAIL || "sales@triangletechnoventures.com";
  const from = process.env.SMTP_USER || "noreply@triangletechnoventures.com";

  if (!isSmtpConfigured()) {
    console.log("--------------------------------------------------");
    console.log("[SMTP NOT CONFIGURED - DEV PREVIEW MODE]");
    console.log("To:", to);
    console.log("Reply-To:", replyTo);
    console.log("Subject:", subject);
    console.log("Body:\n", text);
    console.log("--------------------------------------------------");
    return { mode: "preview", accepted: [to] };
  }

  const transporter = createTransporter();
  const info = await transporter.sendMail({
    from: `"TTVL Website" <${from}>`,
    to,
    replyTo,
    subject,
    text,
    html,
  });

  return { mode: "smtp", messageId: info.messageId };
}

module.exports = { sendCompanyEmail };
