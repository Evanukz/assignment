const express = require('express');
const router = express.Router();
const { requireAuth } = require('./auth');

router.get('/', requireAuth, (req, res) => {
  res.json({
    success: true,
    message: 'Settings for authenticated user.',
    settings: {
      theme: 'light',
      notifications: true,
    },
    user: req.user,
  });
});

module.exports = router;
