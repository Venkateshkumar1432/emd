const jwtUtil = require('../utils/jwt');

// expect Authorization: Bearer <token>
exports.authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: 'No Authorization header' });
  const parts = authHeader.split(' ');
  if (parts.length !== 2 || parts[0] !== 'Bearer') return res.status(401).json({ message: 'Invalid Authorization format' });
  const token = parts[1];
  const payload = jwtUtil.verify(token);
  if (!payload) return res.status(401).json({ message: 'Invalid or expired token' });
  req.user = payload; // { id, email, role }
  next();
};

exports.isAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') return next();
  return res.status(403).json({ message: 'Admin only' });
};

// allow if requesting own employee record OR admin
exports.isSelfOrAdmin = (req, res, next) => {
  const user = req.user;
  const id = parseInt(req.params.id, 10); 

  // If user is admin -> allow
  if (user && user.role === 'admin') return next();

  // If the employee record has userId same as user.id, allow.
  // But we don't fetch DB here (to keep middleware simple). We'll allow if req.user.id matches employee.userId only after fetching.
  // Simpler approach: if token's id === requested id (assuming user.id is equal to employee.userId), allow.
  // This requires that when user signs up you link User.id and Employee.userId.
  if (user && user.id === id) return next();

  return res.status(403).json({ message: 'Forbidden' });
};
