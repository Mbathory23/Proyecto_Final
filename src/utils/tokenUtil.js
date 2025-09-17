const jwt = require('jsonwebtoken');

function signResetToken(payload){
  return jwt.sign(payload, process.env.RESET_TOKEN_SECRET, { expiresIn: process.env.RESET_TOKEN_EXPIRES || '1h' });
}

function verifyResetToken(token){
  return jwt.verify(token, process.env.RESET_TOKEN_SECRET);
}

module.exports = { signResetToken, verifyResetToken };
