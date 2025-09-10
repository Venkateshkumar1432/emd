const jwt = require('jsonwebtoken');
const SECRET = process.env.JWT_SECRET || '1234';

exports.sign = (payload) => {
  return jwt.sign(payload, SECRET, { expiresIn: '8h' });
};

exports.verify = (token) => {
  try {
    return jwt.verify(token, SECRET);
  } catch (e) {
    return null;
  }
};
