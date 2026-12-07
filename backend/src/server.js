require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const { sendCompanyEmail } = require("./mailer");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(",") : "*",
  })
);
app.use(express.json({ limit: "1mb" }));

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 40,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many requests. Please try again in 15 minutes." },
});

app.use("/api/", apiLimiter);

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function validateContactFields({ fullName, companyName, email, phone }) {
  if (!fullName || !companyName || !email || !phone) {
    return "Full Name, Company Name, Email, and Phone are required.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return "Please provide a valid email address.";
  }
  return null;
}

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "ttvl-mailer-api" });
});

// 1. Bulk Quote Basket (RFQ) Endpoint
app.post("/api/rfq", async (req, res) => {
  try {
    const { fullName, companyName, email, phone, location, message, items } = req.body;
    const validationError = validateContactFields({ fullName, companyName, email, phone });
    if (validationError) {
      return res.status(400).json({ error: validationError });
    }
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: "Quote basket cannot be empty." });
    }

    const itemLines = items
      .map(
        (item, idx) =>
          `${idx + 1}. [${item.sku}] ${item.name} (${item.category}) — Qty: ${item.quantity}`
      )
      .join("\n");

    const itemRowsHtml = items
      .map(
        (item, idx) => `
        <tr>
          <td style="padding:8px;border:1px solid #e2e8f0;">${idx + 1}</td>
          <td style="padding:8px;border:1px solid #e2e8f0;">${escapeHtml(item.sku)}</td>
          <td style="padding:8px;border:1px solid #e2e8f0;">${escapeHtml(item.name)}</td>
          <td style="padding:8px;border:1px solid #e2e8f0;">${escapeHtml(item.category)}</td>
          <td style="padding:8px;border:1px solid #e2e8f0;font-weight:bold;">${Number(item.quantity) || 1}</td>
        </tr>`
      )
      .join("");

    const subject = `[RFQ] Quote Request from ${companyName} (${items.length} items)`;
    const text = [
      `New Bulk Quote Request (RFQ)`,
      `Name: ${fullName}`,
      `Company: ${companyName}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Location: ${location || "N/A"}`,
      `Notes: ${message || "N/A"}`,
      ``,
      `Requested Items:`,
      itemLines,
    ].join("\n");

    const html = `
      <h2 style="color:#D90429;">New Bulk Quote Request (RFQ)</h2>
      <p><strong>Name:</strong> ${escapeHtml(fullName)}<br/>
      <strong>Company:</strong> ${escapeHtml(companyName)}<br/>
      <strong>Email:</strong> ${escapeHtml(email)}<br/>
      <strong>Phone:</strong> ${escapeHtml(phone)}<br/>
      <strong>Location:</strong> ${escapeHtml(location || "N/A")}</p>
      <p><strong>Notes:</strong><br/>${escapeHtml(message || "N/A")}</p>
      <h3>Requested Items</h3>
      <table style="border-collapse:collapse;width:100%;font-family:sans-serif;font-size:13px;">
        <thead>
          <tr style="background:#f8fafc;">
            <th style="padding:8px;border:1px solid #e2e8f0;">#</th>
            <th style="padding:8px;border:1px solid #e2e8f0;">SKU</th>
            <th style="padding:8px;border:1px solid #e2e8f0;">Item</th>
            <th style="padding:8px;border:1px solid #e2e8f0;">Category</th>
            <th style="padding:8px;border:1px solid #e2e8f0;">Qty</th>
          </tr>
        </thead>
        <tbody>${itemRowsHtml}</tbody>
      </table>
    `;

    const result = await sendCompanyEmail({ subject, replyTo: email, text, html });
    return res.json({ success: true, ...result });
  } catch (err) {
    console.error("RFQ error:", err);
    return res.status(500).json({ error: "Failed to send RFQ email." });
  }
});

// 2. Book Site Survey Endpoint
app.post("/api/site-survey", async (req, res) => {
  try {
    const {
      fullName,
      companyName,
      email,
      phone,
      location,
      preferredDate,
      serviceInterest,
      message,
    } = req.body;

    const validationError = validateContactFields({ fullName, companyName, email, phone });
    if (validationError) {
      return res.status(400).json({ error: validationError });
    }

    const subject = `[Site Survey] Booking from ${companyName}`;
    const text = [
      `New Engineering Site Survey Request`,
      `Name: ${fullName}`,
      `Company: ${companyName}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Site Location: ${location || "N/A"}`,
      `Preferred Date: ${preferredDate || "Flexible"}`,
      `Service Category: ${serviceInterest || "General"}`,
      `Notes: ${message || "N/A"}`,
    ].join("\n");

    const html = `
      <h2 style="color:#D90429;">Engineering Site Survey Booking</h2>
      <p><strong>Name:</strong> ${escapeHtml(fullName)}<br/>
      <strong>Company:</strong> ${escapeHtml(companyName)}<br/>
      <strong>Email:</strong> ${escapeHtml(email)}<br/>
      <strong>Phone:</strong> ${escapeHtml(phone)}<br/>
      <strong>Site Location:</strong> ${escapeHtml(location || "N/A")}<br/>
      <strong>Preferred Date:</strong> ${escapeHtml(preferredDate || "Flexible")}<br/>
      <strong>Service Category:</strong> ${escapeHtml(serviceInterest || "General")}</p>
      <p><strong>Notes:</strong><br/>${escapeHtml(message || "N/A")}</p>
    `;

    const result = await sendCompanyEmail({ subject, replyTo: email, text, html });
    return res.json({ success: true, ...result });
  } catch (err) {
    console.error("Site survey error:", err);
    return res.status(500).json({ error: "Failed to book site survey." });
  }
});

// 3. General Contact Form Endpoint
app.post("/api/contact", async (req, res) => {
  try {
    const { fullName, companyName, email, phone, message } = req.body;
    const validationError = validateContactFields({ fullName, companyName, email, phone });
    if (validationError) {
      return res.status(400).json({ error: validationError });
    }
    if (!message) {
      return res.status(400).json({ error: "Message is required." });
    }

    const subject = `[Website Inquiry] Message from ${companyName}`;
    const text = [
      `New Website Contact Inquiry`,
      `Name: ${fullName}`,
      `Company: ${companyName}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      ``,
      `Message:`,
      message,
    ].join("\n");

    const html = `
      <h2 style="color:#D90429;">New Website Contact Inquiry</h2>
      <p><strong>Name:</strong> ${escapeHtml(fullName)}<br/>
      <strong>Company:</strong> ${escapeHtml(companyName)}<br/>
      <strong>Email:</strong> ${escapeHtml(email)}<br/>
      <strong>Phone:</strong> ${escapeHtml(phone)}</p>
      <p><strong>Message:</strong><br/>${escapeHtml(message)}</p>
    `;

    const result = await sendCompanyEmail({ subject, replyTo: email, text, html });
    return res.json({ success: true, ...result });
  } catch (err) {
    console.error("Contact error:", err);
    return res.status(500).json({ error: "Failed to send contact inquiry." });
  }
});

app.listen(PORT, () => {
  console.log(`TTVL Backend API listening on http://localhost:${PORT}`);
});
