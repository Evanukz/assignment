const express = require('express');
const router = express.Router();
const { requireAuth } = require('./auth');

router.get('/', requireAuth, (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to the dashboard.',
    user: req.user,
  });
});

module.exports = router;
