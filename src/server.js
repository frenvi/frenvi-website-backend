import express from "express";
import path from "path";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import contactRoutes from "./routes/contactRoutes.js";
import cmsRoutes from "./routes/cmsRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const DEFAULT_ORIGINS = [
  "https://frenvi.co",
  "https://www.frenvi.co",
  "https://new.frenvi.co",
  "https://admin.frenvi.co",
  "https://frenvi-website-frontend.vercel.app",
  "https://frenvi-website-admin.vercel.app",
  "http://localhost:5173",
  "http://admin.localhost:5174",
];

const allowedOrigins = [
  ...new Set(
    `${DEFAULT_ORIGINS.join(",")},${process.env.CLIENT_URL || ""}`
      .split(",")
      .map((o) => o.trim())
      .filter(Boolean)
  ),
];

app.use(
  cors({
    origin: (origin, cb) => {
      if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
      cb(null, false);
    },
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use(express.json());

app.get("/api/health", (req, res) =>
  res.json({ status: "ok", database: mongoose.connection.readyState === 1 ? "connected" : "memory" })
);

app.use("/api/contact", contactRoutes);
app.use("/api", cmsRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/uploads", express.static(path.resolve(process.cwd(), "uploads")));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
connectDB();
