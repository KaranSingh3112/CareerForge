import express from "express";

const app = express();

app.use(express.json());

app.get("/api/health", (req,res) => {
    res.status(200).json({ status: "ok", message: "CareerForge API is running" });
})

app.get("/api/about", (req, res) => {
  res.json({ name: "CareerForge", tagline: "Build your skills. Shape your career." });
});

app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
})

export default app;