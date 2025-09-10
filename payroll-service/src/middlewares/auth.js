const jwt = require('jsonwebtoken');
const SECRET = process.env.JWT_SECRET || 1234;

exports.authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: 'No Authorization header' });
  const parts = authHeader.split(' ');
  if (parts.length !== 2 || parts[0] !== 'Bearer') return res.status(401).json({ message: 'Invalid Authorization format' });
  const token = parts[1];
  try {
    const payload = jwt.verify(token, SECRET);
    req.user = payload; // { id, email, role }
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};

exports.isAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') return next();
  return res.status(403).json({ message: 'Admin only' });
};

exports.isOwnerOrAdmin = (req, res, next) => {
  const user = req.user;
  const empId = parseInt(req.query.employeeId || req.params.id || 0, 10);
  // Admin can access; owner can access if user.id === employeeId
  if (user && user.role === 'admin') return next();
  if (user && user.id === empId) return next();
  return res.status(403).json({ message: 'Forbidden' });
};
