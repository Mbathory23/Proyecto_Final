const passport = require('passport');
require('../config/passport.js'); // registra la estrategia
const UserDTO = require('../dtos/UserDTO');

function current(req, res, next) {
  passport.authenticate('jwt', { session: false }, (err, user) => {
    if (err) return next(err);
    if (!user) return res.status(401).json({ error: 'Unauthorized' });
    req.user = new UserDTO(user);
    req.user.__full = user; // opcional interno
    next();
  })(req, res, next);
}

module.exports = current;
