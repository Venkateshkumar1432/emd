const jwt = require('jsonwebtoken');
const SECRET = process.env.JWT_SECRET || 'default-secret';

exports.verify = (token) => {
  try {
    return jwt.verify(token, SECRET);
  } catch (e) {
    return null;
  }
};

// optional helper if service needs to sign tokens (not required here)
exports.sign = (payload) => {
  return jwt.sign(payload, SECRET, { expiresIn: '8h' });
};
