import argon2 from "argon2"
import User from "../models/User.js"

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