const express = require('express');
const router = express.Router();
const { requireAuth, destroySession } = require('./auth');

router.post('/', requireAuth, (req, res) => {
  destroySession(req.sessionId);
  res.json({
    success: true,
    message: 'Logged out successfully. Protected routes are no longer accessible with this session.',
  });
});

module.exports = router;
