import argon2 from "argon2"
import User from "../models/User.js"
import { OAuth2Client } from "google-auth-library";
import startSession from "../utils/startSession.js";

const googleClient = new OAuth2Client();

export async function register(req, res) {
    const {name, email, password} = req.body ?? {};

    if ([name, email, password].some((value) => typeof value !== "string")) {
        return res.status(400).json({message: "Name, email and password are required."});
    }

    if(!name.trim() || !/^\S+@\S+\.\S+$/.test(email.trim())){
        return res.status(400).json({message: "Enter a name and valid email."});
    }

    if (password.length < 8 || password.length > 128) {
        return res.status(400).json({message: "Password must be 8 to 128 characters."});
    }

    const passwordHash = await argon2.hash(password);
    const user = await User.create({name, email: email.trim(), passwordHash});

    res.status(201).json({
        user: {id: user.id, name: user.name, email: user.email},
    })
}

export async function login(req, res) {
    const {email, password} = req.body ?? {}

    if(typeof email !== "string" || typeof password !== "string" || password.length > 128){
        return res.status(400).json({message: "Enter your email and password."});
    }

    const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+passwordHash");
    const isMatch = user?.passwordHash ? await argon2.verify(user.passwordHash, password) : false;

    if(!isMatch){
        return res.status(401).json({message: "Invalid email or password."});
    }

    startSession(res, user);
}

export function getMe(req, res) {
  const { id, name, email } = req.user;
  res.json({ user: { id, name, email } });
}

export function logout(req, res) {
  res.clearCookie("session", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  });
  res.json({ message: "Logged out." });
}

export async function googleLogin(req, res) {
    const {credential} = req.body ?? {};
    const audience = process.env.GOOGLE_CLIENT_ID;
    if(!audience) throw new Error("GOOGLE_CLIENT_ID is missing");
    let payload;
    try {
        const ticket = await googleClient.verifyIdToken({ idToken: credential, audience});
        payload = ticket.getPayload();
    } catch {
        return res.status(401).json({ message: "Google sign-in failed."})
    }
    const {sub, email, email_verified, name} = payload;
    if(!email || !email_verified){
        return res.status(401).json({message: "Google email is not verified."})
    }
    let user = await User.findOne({ googleId: sub });
    if(!user){
        const existing = await User.findOne({ email: email.toLowerCase() });
        if (existing){
            return res.status(409).json({
                message: "An account with this email exists. Log in with your password"
            });
        }
        user = await User.create({
            name: (name || email).slice(0,100),
            email,
            googleId: sub,
        });
    }
    startSession(res, user);
}