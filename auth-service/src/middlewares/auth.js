const jwtUtil = require('../utils/jwt');

exports.authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: 'No Authorization header' });
  const parts = authHeader.split(' ');
  if (parts.length !== 2 || parts[0] !== 'Bearer') return res.status(401).json({ message: 'Invalid Authorization format' });
  const token = parts[1];
  const payload = jwtUtil.verify(token);
  if (!payload) return res.status(401).json({ message: 'Invalid or expired token' });
  req.user = payload;
  next();
};

exports.isAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') return next();
  return res.status(403).json({ message: 'Admin only' });
};

exports.isEmployee = (req, res, next) => {
  if (req.user && req.user.role === 'employee') return next();
  return res.status(403).json({ message: 'Employee only' });
};
