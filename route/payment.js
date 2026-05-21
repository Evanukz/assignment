const express = require('express');
const router = express.Router();
const { requireAuth } = require('./auth');

router.get('/', requireAuth, (req, res) => {
  res.json({
    success: true,
    message: 'Payment info for authenticated user.',
    paymentInfo: {
      cardLast4: '4242',
      subscription: 'premium',
    },
    user: req.user,
  });
});

module.exports = router;
