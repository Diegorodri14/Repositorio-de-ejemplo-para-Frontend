import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";

import authRoutes from "./src/routes/auth.js";
import studentRoutes from "./src/routes/students.js";
import taskRoutes from "./src/routes/tasks.js";

const app = express();

app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:5174"],
  credentials: true,
}));

app.use(cookieParser());
app.use(express.json({ limit: "10mb" }));

app.get("/api/health", (req, res) => {
  res.json({ ok: true, message: "API Chivo Pets funcionando" });
});

app.use("/api/auth", authRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/tasks", taskRoutes);

export default app;
