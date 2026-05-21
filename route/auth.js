const users = [
  { email: 'user@gmail.com', password: '12345', role: 'admin', createdAt: new Date().toISOString() },
];

const sessions = new Map();
const SESSION_LIFETIME_MS = 30 * 60 * 1000; // 30 minutes
const ROLES = ['admin', 'user'];

function findUserByEmail(email) {
  return users.find((user) => user.email === email);
};

function updateUserPassword(email, newPassword) {
  const user = findUserByEmail(email);
  if (!user) {
    return null;
  }
  user.password = newPassword;
  return user;
};

function registerUser(email, password, role = 'user') {
  const normalizedRole = ROLES.includes(role) ? role : 'user';
  const user = {
    email,
    password,
    role: normalizedRole,
    createdAt: new Date().toISOString(),
  };
  users.push(user);
  return user;
};

function createSession(user) {
  const sessionId = `sess-${Math.random().toString(36).slice(2)}-${Date.now()}`;
  sessions.set(sessionId, {
    user: {
      email: user.email,
      role: user.role,
    },
    createdAt: Date.now(),
  });
  return sessionId;
};

function getSession(sessionId) {
  const session = sessions.get(sessionId);
  if (!session) {
    return null;
  };

  if (Date.now() - session.createdAt > SESSION_LIFETIME_MS) {
    sessions.delete(sessionId);
    return null;
  };

  return session;
};

function requireAuth(req, res, next) {
  const sessionId = req.headers['x-session-id'];
  if (!sessionId) {
    return res.status(401).json({
      success: false,
      message: 'Session ID required in x-session-id header.',
    });
  };

  const session = getSession(sessionId);
  if (!session) {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired session.',
    });
  };

  req.sessionId = sessionId;
  req.user = session.user;
  next();
};

function requireRole(role) {
  return (req, res, next) => {
    requireAuth(req, res, () => {
      if (req.user.role !== role) {
        return res.status(403).json({
          success: false,
          message: `${role.charAt(0).toUpperCase() + role.slice(1)} role required.`,
        });
      }
      next();
    });
  };
};

const requireAdmin = requireRole('admin');

function destroySession(sessionId) {
  return sessions.delete(sessionId);
};

module.exports = {
  users,
  ROLES,
  findUserByEmail,
  updateUserPassword,
  registerUser,
  createSession,
  requireAuth,
  requireRole,
  requireAdmin,
  destroySession,
};
