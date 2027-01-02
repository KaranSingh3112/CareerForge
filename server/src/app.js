import express from "express";
import authRoutes from "./routes/authRoutes.js"
import errorHandler from "./middleware/errorHandler.js";
import checkOrigin from "./middleware/checkOrigin.js";
import cookieParser from "cookie-parser";
import resumeRoutes from "./routes/resumeRoutes.js"

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(checkOrigin);

app.get("/api/health", (req,res) => {
    res.status(200).json({ status: "ok", message: "CareerForge API is running" });
})

app.get("/api/about", (req, res) => {
  res.json({ name: "CareerForge", tagline: "Build your skills. Shape your career." });
});

app.use("/api/auth", authRoutes)
app.use("/api/resumes", resumeRoutes);

app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
})

app.use(errorHandler);

export default app;