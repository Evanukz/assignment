const express = require('express');
const router = express.Router();
const { requireAuth, findUserByEmail, updateUserPassword } = require('./auth');

router.post('/', requireAuth, (req, res) => {
  const { oldPassword, newPassword } = req.body;

  if (!oldPassword || !newPassword) {
    return res.status(400).json({
      success: false,
      message: 'Old password and new password are required.',
    });
  }

  const user = findUserByEmail(req.user.email);
  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'Logged in user not found.',
    });
  }

  if (user.password !== oldPassword) {
    return res.status(400).json({
      success: false,
      message: 'Old password does not match.',
    });
  }

  updateUserPassword(user.email, newPassword);
  res.json({
    success: true,
    message: 'Password changed successfully.',
  });
});

module.exports = router;
