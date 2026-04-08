const jwt = require('jsonwebtoken');

function auth(token) {
  if (!token) {
    throw new Error('Authentication token missing');
  }

  try {
    const cleanToken = token.startsWith('Bearer ')
      ? token.split(' ')[1]
      : token;

    const decoded = jwt.verify(cleanToken, process.env.JWT_SECRET);
    return decoded;
  } catch (error) {
    throw new Error('Invalid or expired token');
  }
}

module.exports = auth;