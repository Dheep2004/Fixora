const jwt = require('jsonwebtoken');

// Verifies the JWT token in the Authorization header.
// On success, attaches the decoded user payload to req.user and calls next().
// On failure, returns 401 Missing or invalid token.
function verifyJwt(req, res, next) {
  const header = req.headers['authorization'];
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Missing or invalid token' });
  }
  const token = header.slice(7);
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Missing or invalid token' });
  }
}

// Role-based access control middleware factory.
// Returns a middleware that allows access only if req.user.role is in `roles`.
function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    next();
  };
}

module.exports = { verifyJwt, requireRole };
