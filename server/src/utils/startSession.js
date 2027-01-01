import jwt from "jsonwebtoken";

function startSession(res, user) {
    const token = jwt.sign({ sub: user.id }, process.env.JWT_SECRET, {
        expiresIn: "1h",
    });

    res.cookie("session", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 60 * 60 * 1000,
    })
    res.json({ user: {id: user.id, name: user.name, email: user.email}})
}

export default startSession;