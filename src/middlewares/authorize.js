/*function authorize(allowedRoles = []){
  return (req, res, next) => {
    const role = req.user && req.user.role;
    if (!role) return res.status(401).json({ error: 'Unauthorized' });
    if (!allowedRoles.includes(role)) return res.status(403).json({ error: 'Forbidden' });
    next();
  }
}

module.exports = authorize;*/

// src/middlewares/authorize.js
function authorize(allowedRoles = []) {
  return (req, res, next) => {
    const role = req.user && req.user.role;
    if (!role) return res.status(401).json({ error: 'Unauthorized' });
    if (!allowedRoles.includes(role)) return res.status(403).json({ error: 'Forbidden' });
    next();
  };
}

module.exports = authorize;

