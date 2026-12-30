function checkOrigin(req, res, next) {
  const origin = req.get("origin");
  const allowed = process.env.CLIENT_URL || "http://localhost:5173";
  const isSafe = ["GET", "HEAD", "OPTIONS"].includes(req.method);

  if (!isSafe && origin && origin !== allowed) {
    return res.status(403).json({ message: "Request blocked." });
  }

  next();
}

export default checkOrigin;