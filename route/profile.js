const express = require('express');
const router = express.Router();
const { requireAuth } = require('./auth');

router.get("/", (req, res) => {
  res.json({
    success: true,
    user: {
       name: "Evan",
       email: "Evan@gmail.com",
       role: "user"}
  });
});

router.get('/', requireAuth, (req, res) => {
  const permissions = req.user.role === 'admin'
    ? ['view-profile', 'view-all-users', 'manage-settings']
    : ['view-profile'];

  res.json({
    success: true,
    message: 'Profile data for logged in user.',
    user: req.user,
    permissions,
  });
});

module.exports = router;
