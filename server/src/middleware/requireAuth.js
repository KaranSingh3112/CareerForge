import jwt from "jsonwebtoken";
import User from "../models/User.js";

async function requireAuth(req, res, next) {
  let payload;

  try {
    payload = jwt.verify(req.cookies.session, process.env.JWT_SECRET, {
      algorithms: ["HS256"],
    });
  } catch {
    return res.status(401).json({ message: "Please log in." });
  }

  const user = await User.findById(payload.sub);
  if (!user) return res.status(401).json({ message: "Please log in." });

  req.user = user;
  next();
}

export default requireAuth;