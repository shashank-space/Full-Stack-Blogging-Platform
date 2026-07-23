import express from "express";
import path from "path";
import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./config/db.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

// Database
connectDB();

// Serve uploaded images
app.use(
  "/uploads",
  express.static(path.join(process.cwd(), "uploads"))
);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});