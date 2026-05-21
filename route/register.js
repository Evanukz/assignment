const express = require('express');
const { findUserByEmail, registerUser } = require('./auth');
const router = express.Router();

router.get("/", (req, res) => {
  res.send("Register GET route working");
});

router.post("/", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: 'Email and password are required.',
    });
  }

  if (findUserByEmail(email)) {
    return res.status(400).json({
      success: false,
      message: 'User already exists.',
    });
  }

  const user = registerUser(email, password, 'user');
  res.status(201).json({
    success: true,
    message: 'User registered successfully.',
    user: {
      email: user.email,
      role: user.role,
      createdAt: user.createdAt,
    },
  });
});



module.exports = router;
