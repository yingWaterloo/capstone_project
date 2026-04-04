const jwt = require('jsonwebtoken');

function auth(token) {
  if (!token) {
    throw new Error('Authentication token missing');
  }

  try {
    const cleanToken = token.startsWith('Bearer ')
      ? token.split(' ')[1]
      : token;

    return jwt.verify(cleanToken, process.env.JWT_SECRET);
  } catch (error) {
    throw new Error('Invalid or expired token');
  }
}

module.exports = auth;