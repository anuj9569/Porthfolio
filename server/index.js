import express from "express";
import cors from "cors";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distPath = path.resolve(__dirname, "../dist");

dotenv.config({ path: path.join(__dirname, ".env") });

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const EMAIL_TO = process.env.EMAIL_TO || "anujnishad0015@gmail.com";

const allowedOrigins = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(",").map((origin) => origin.trim()).filter(Boolean)
  : ["http://localhost:5173", "http://127.0.0.1:5173"];

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow same-origin / server-to-server requests (no Origin header)
      if (!origin || allowedOrigins.includes("*") || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      // Also allow the service's own Render URL automatically
      if (process.env.RENDER_EXTERNAL_URL && origin === process.env.RENDER_EXTERNAL_URL) {
        return callback(null, true);
      }
      return callback(null, false);
    },
  })
);
app.use(express.json({ limit: "20kb" }));

const escapeHtml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const createTransporter = () => {
  const emailUser = process.env.EMAIL_USER?.trim();
  const emailPass = process.env.EMAIL_PASS?.replace(/\s+/g, "");

  if (!emailUser || !emailPass || emailPass === "your_16_char_gmail_app_password") {
    return null;
  }

  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: emailUser,
      pass: emailPass,
    },
  });
};

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    configured: Boolean(createTransporter()),
  });
});

app.post("/api/contact", async (req, res) => {
  const { user_name, user_email, user_phone, subject, message } = req.body || {};

  const name = typeof user_name === "string" ? user_name.trim() : "";
  const email = typeof user_email === "string" ? user_email.trim() : "";
  const phone = typeof user_phone === "string" ? user_phone.trim() : "";
  const mailSubject = typeof subject === "string" ? subject.trim() : "";
  const mailMessage = typeof message === "string" ? message.trim() : "";

  if (!name || !email || !phone || !mailSubject || !mailMessage) {
    return res.status(400).json({
      success: false,
      error: "Please fill in all fields.",
    });
  }

  if (!isValidEmail(email)) {
    return res.status(400).json({
      success: false,
      error: "Please enter a valid email address.",
    });
  }

  const phoneDigits = phone.replace(/\D/g, "");
  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    return res.status(400).json({
      success: false,
      error: "Please enter a valid mobile number (10–15 digits).",
    });
  }

  const transporter = createTransporter();
  if (!transporter) {
    console.error("Email credentials missing: set EMAIL_USER and EMAIL_PASS in server/.env");
    return res.status(503).json({
      success: false,
      error: "Email server is not configured yet. Please set EMAIL_USER and EMAIL_PASS in server/.env.",
    });
  }

  try {
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
      to: EMAIL_TO,
      replyTo: email,
      subject: `[Portfolio] ${mailSubject}`,
      text: `Name: ${name}\nEmail: ${email}\nMobile: ${phone}\nSubject: ${mailSubject}\n\nMessage:\n${mailMessage}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 10px; overflow: hidden;">
          <div style="background: #000000; color: #38bdf8; padding: 16px 20px;">
            <h2 style="margin: 0; font-size: 18px;">New Portfolio Contact Message</h2>
          </div>
          <div style="padding: 20px; color: #0f172a; line-height: 1.6;">
            <p style="margin: 0 0 8px;"><strong>Name:</strong> ${escapeHtml(name)}</p>
            <p style="margin: 0 0 8px;"><strong>Email:</strong> ${escapeHtml(email)}</p>
            <p style="margin: 0 0 8px;"><strong>Mobile:</strong> ${escapeHtml(phone)}</p>
            <p style="margin: 0 0 16px;"><strong>Subject:</strong> ${escapeHtml(mailSubject)}</p>
            <div style="background: #f8fafc; border-left: 4px solid #38bdf8; padding: 12px 16px; white-space: pre-wrap;">${escapeHtml(mailMessage)}</div>
          </div>
        </div>
      `,
    });

    return res.status(200).json({
      success: true,
      message: "Message sent successfully!",
    });
  } catch (error) {
    console.error("Failed to send email:", error);
    const message =
      error?.code === "EAUTH"
        ? "Gmail authentication failed. Check EMAIL_USER and your 16-char App Password in server/.env."
        : "Failed to send message. Please try again later.";
    return res.status(500).json({
      success: false,
      error: message,
    });
  }
});

// Serve built Vite frontend in production (single-service deployment on Render)
const indexHtmlPath = path.join(distPath, "index.html");
if (fs.existsSync(indexHtmlPath)) {
  app.use(express.static(distPath));
  app.get(/^\/(?!api(\/|$)).*/, (_req, res) => {
    res.sendFile(indexHtmlPath);
  });
}

app.use("/api", (_req, res) => {
  res.status(404).json({ success: false, error: "API route not found." });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on http://localhost:${PORT} (forwarding contact mail to ${EMAIL_TO})`);
});
