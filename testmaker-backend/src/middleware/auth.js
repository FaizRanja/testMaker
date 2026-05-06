const jwt = require('jsonwebtoken');

// Verify JWT Token
const verifyToken = (req, res, next) => {
  const token = req.header('Authorization')?.split(' ')[1];

  if (!token) {
    console.log(`[AUTH] No token found for ${req.method} ${req.url}`);
    return res.status(401).json({ message: 'No token, authorization denied' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    console.log(`[AUTH] User verified: ID ${decoded.id} (${decoded.role})`);

    next();
  } catch (err) {
    console.log(`[AUTH] Token verification failed: ${err.message}`);
    res.status(401).json({ message: 'Token is not valid' });
  }
};

// Require Admin Role
const requireAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'ADMIN') {
    next();
  } else {
    res.status(403).json({ message: 'Access denied: Admin role required' });
  }
};

// Require Institute Role
const requireInstitute = (req, res, next) => {
  if (req.user && (req.user.role === 'INSTITUTE' || req.user.role === 'ADMIN')) {
    next();
  } else {
    res.status(403).json({ message: 'Access denied: Institute role required' });
  }
};

module.exports = {
  verifyToken,
  requireAdmin,
  requireInstitute
};
