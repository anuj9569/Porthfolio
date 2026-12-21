import express from "express";
import cors from "cors";
import nodemailer from "nodemailer";
import mongoose from "mongoose";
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
const MONGODB_URI = process.env.MONGODB_URI?.trim() || "";

const contactSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    subject: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

const ContactMessage =
  mongoose.models.ContactMessage || mongoose.model("ContactMessage", contactSchema);

if (MONGODB_URI && !MONGODB_URI.includes("<db_username>")) {
  mongoose
    .connect(MONGODB_URI, { dbName: process.env.MONGODB_DB || "portfolio" })
    .then(() => console.log("Connected to MongoDB"))
    .catch((err) => console.error("MongoDB connection error:", err.message));
} else if (MONGODB_URI.includes("<db_username>")) {
  console.warn("MONGODB_URI still contains <db_username> placeholder; skipping MongoDB connection.");
}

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

const getResendApiKey = () => process.env.RESEND_API_KEY?.trim() || "";
const getBrevoApiKey = () => process.env.BREVO_API_KEY?.trim() || "";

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
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });
};

const getMailProvider = () => {
  if (getResendApiKey()) return "resend";
  if (getBrevoApiKey()) return "brevo";
  if (createTransporter()) return "smtp";
  return "none";
};

const sendViaResend = async ({ name, email, phone, mailSubject, mailMessage, html, text }) => {
  const fromEmail = process.env.RESEND_FROM?.trim() || "Portfolio Contact <onboarding@resend.dev>";
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${getResendApiKey()}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [EMAIL_TO],
      reply_to: email,
      subject: `[Portfolio] ${mailSubject}`,
      html,
      text,
    }),
    signal: AbortSignal.timeout(12000),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const err = new Error(data?.message || `Resend API error (${response.status})`);
    err.code = "RESEND_ERROR";
    throw err;
  }
  return { name, id: data?.id, phone };
};

const sendViaBrevo = async ({ name, email, mailSubject, html, text }) => {
  const senderEmail = process.env.BREVO_SENDER_EMAIL?.trim() || process.env.EMAIL_USER?.trim() || EMAIL_TO;
  const response = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      "api-key": getBrevoApiKey(),
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      sender: { name: "Portfolio Contact", email: senderEmail },
      to: [{ email: EMAIL_TO }],
      replyTo: { email, name },
      subject: `[Portfolio] ${mailSubject}`,
      htmlContent: html,
      textContent: text,
    }),
    signal: AbortSignal.timeout(12000),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const err = new Error(data?.message || `Brevo API error (${response.status})`);
    err.code = "BREVO_ERROR";
    throw err;
  }
  return data;
};

app.get("/api/health", (_req, res) => {
  const provider = getMailProvider();
  res.json({
    ok: true,
    configured: provider !== "none",
    provider,
    dbConnected: mongoose.connection.readyState === 1,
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

  const provider = getMailProvider();
  const isDbConnected = mongoose.connection.readyState === 1;

  if (provider === "none" && !isDbConnected) {
    console.error("Neither email nor MongoDB is configured.");
    return res.status(503).json({
      success: false,
      error: "Contact service is not configured yet.",
    });
  }

  let savedToDb = false;
  if (isDbConnected) {
    try {
      await ContactMessage.create({
        name,
        email,
        phone,
        subject: mailSubject,
        message: mailMessage,
      });
      savedToDb = true;
    } catch (dbErr) {
      console.error("Failed to save contact message to MongoDB:", dbErr);
    }
  }

  const text = `Name: ${name}\nEmail: ${email}\nMobile: ${phone}\nSubject: ${mailSubject}\n\nMessage:\n${mailMessage}`;
  const html = `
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
      `;

  try {
    if (provider === "resend") {
      await sendViaResend({ name, email, phone, mailSubject, mailMessage, html, text });
    } else if (provider === "brevo") {
      await sendViaBrevo({ name, email, mailSubject, html, text });
    } else if (provider === "smtp") {
      const transporter = createTransporter();
      await transporter.sendMail({
        from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
        to: EMAIL_TO,
        replyTo: email,
        subject: `[Portfolio] ${mailSubject}`,
        text,
        html,
      });
    }

    return res.status(200).json({
      success: true,
      savedToDb,
      message: "Message sent successfully!",
    });
  } catch (error) {
    console.error(`Failed to send email via ${provider}:`, error);
    if (savedToDb) {
      return res.status(200).json({
        success: true,
        savedToDb: true,
        message: "Message saved to database!",
      });
    }
    let errorMessage = "Failed to send message. Please try again later.";
    if (error?.code === "EAUTH") {
      errorMessage = "Gmail authentication failed. Check EMAIL_USER and your 16-char App Password.";
    } else if (error?.code === "ETIMEDOUT" || error?.code === "ESOCKET" || error?.code === "ECONNECTION") {
      errorMessage = "SMTP connection timed out (Render free tier blocks SMTP ports 465/587). Add RESEND_API_KEY or BREVO_API_KEY in Render env vars.";
    } else if (error?.code === "RESEND_ERROR" || error?.code === "BREVO_ERROR") {
      errorMessage = error.message;
    }
    return res.status(500).json({
      success: false,
      error: errorMessage,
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
