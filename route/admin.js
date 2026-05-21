const express = require('express');
const router = express.Router();
const { requireAdmin } = require('./auth');

router.get('/', requireAdmin, (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to the admin area.',
    user: req.user,
  });
});

module.exports = router;
