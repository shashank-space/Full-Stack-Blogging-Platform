import express from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

import authRoutes from "./routes/authRoutes.js";
import postRoutes from "./routes/postRoutes.js";
import commentRoutes from "./routes/commentRoutes.js";
import userRoutes from "./routes/userRoutes.js";

import { notFound, errorHandler } from "./middleware/errorMiddleware.js";

dotenv.config();

const app = express();

// =============================
// __dirname for ES Modules
// =============================
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// =============================
// Middlewares
// =============================
app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(morgan("dev"));

// =============================
// Static Upload Folder
// =============================
app.use(
  "/uploads",
  express.static(path.join(__dirname, "../uploads"))
);

// =============================
// Health Check
// =============================
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Blog API Running 🚀",
  });
});

// =============================
// API Routes
// =============================
app.use("/api/auth", authRoutes);

app.use("/api/posts", postRoutes);

app.use("/api/comments", commentRoutes);

app.use("/api/users", userRoutes);

// =============================
// Error Middleware
// =============================
app.use(notFound);

app.use(errorHandler);

export default app;