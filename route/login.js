const express = require("express")
const { findUserByEmail, createSession } = require('./auth')

const router = express.Router()

const failedLoginAttempts = new Map()
const MAX_FAILED_ATTEMPTS = 3

router.get("/", (req, res) => {

   res.send("Login route working");

});

router.post("/", (req, res) => {
    const { email, password } = req.body

    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message: "Email and password are required."
        });
    }

    const attempt = failedLoginAttempts.get(email) || { count: 0, blocked: false }
    if (attempt.blocked) {
        return res.status(403).json({
            success: false,
            message: "Account locked after too many failed login attempts."
        });
    }

    const user = findUserByEmail(email)
    if (!user || user.password !== password) {
        const count = attempt.count + 1
        const blocked = count >= MAX_FAILED_ATTEMPTS
        failedLoginAttempts.set(email, { count, blocked })

        return res.status(blocked ? 403 : 401).json({
            success: false,
            message: blocked
                ? `Account locked after ${MAX_FAILED_ATTEMPTS} failed login attempts.`
                : "Invalid email or password."
        });
    }

    failedLoginAttempts.delete(email)
    const sessionId = createSession(user)

    return res.json({
        success: true,
        message: "Login successful.",
        role: user.role,
        sessionId,
    });
});

module.exports = router;