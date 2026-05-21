const express = require('express');
const router = express.Router();
const { requireAdmin } = require('./auth');

router.delete('/', requireAdmin, (req, res) => {
  res.json({
    success: true,
    message: 'User deletion endpoint accessed by admin.',
  });
});

module.exports = router;
