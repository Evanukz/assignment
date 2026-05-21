const express = require('express');
const router = express.Router();
const { requireAdmin } = require('./auth');

router.get('/', requireAdmin, (req, res) => {
  res.json({
    success: true,
    message: 'Manage users endpoint accessed by admin.',
    users: [
      { id: 1, email: 'user@gmail.com', role: 'user' },
      { id: 2, email: 'admin@gmail.com', role: 'admin' },
    ],
  });
});

module.exports = router;
