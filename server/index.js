import express from "express";
import cors from "cors";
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
  mongoose.models.Contact || mongoose.model("Contact", contactSchema, "contact");

let lastDbError = null;
let connectPromise = null;

const connectToMongo = async () => {
  if (mongoose.connection.readyState === 1) return true;
  if (!MONGODB_URI || MONGODB_URI.includes("<db_username>")) {
    lastDbError = "MONGODB_URI is not set in environment variables.";
    return false;
  }
  if (!connectPromise) {
    connectPromise = mongoose
      .connect(MONGODB_URI, {
        dbName: process.env.MONGODB_DB || "portfolio",
        serverSelectionTimeoutMS: 8000,
      })
      .then(() => {
        lastDbError = null;
        console.log("Connected to MongoDB");
        return true;
      })
      .catch((err) => {
        lastDbError = err.message;
        console.error("MongoDB connection error:", err.message);
        return false;
      })
      .finally(() => {
        connectPromise = null;
      });
  }
  return connectPromise;
};

connectToMongo();

const defaultOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "https://porthfolio-anuj.onrender.com",
  "https://porthfolio.onrender.com",
  "https://portfolio.onrender.com",
];

const allowedOrigins = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(",").map((origin) => origin.trim()).filter(Boolean)
  : defaultOrigins;

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes("*") || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      if (process.env.RENDER_EXTERNAL_URL && origin === process.env.RENDER_EXTERNAL_URL) {
        return callback(null, true);
      }
      return callback(null, false);
    },
  })
);
app.use(express.json({ limit: "20kb" }));

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    dbConnected: mongoose.connection.readyState === 1,
    hasMongoUri: Boolean(MONGODB_URI && !MONGODB_URI.includes("<db_username>")),
    dbError: lastDbError,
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

  if (mongoose.connection.readyState !== 1) {
    const connected = await connectToMongo();
    if (!connected) {
      return res.status(503).json({
        success: false,
        error: lastDbError || "Database is not connected. Check MONGODB_URI.",
      });
    }
  }

  try {
    const saved = await ContactMessage.create({
      name,
      email,
      phone,
      subject: mailSubject,
      message: mailMessage,
    });

    return res.status(200).json({
      success: true,
      id: saved._id,
      createdAt: saved.createdAt,
      message: "Message saved successfully!",
    });
  } catch (error) {
    console.error("Failed to save contact message:", error);
    return res.status(500).json({
      success: false,
      error: "Failed to save message. Please try again later.",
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
  console.log(`Server running on http://localhost:${PORT}`);
});
