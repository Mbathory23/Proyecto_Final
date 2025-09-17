const AuthService = require('../services/AuthService');

module.exports = {
  register: async (req, res, next) => {
    try {
      const dto = await AuthService.register(req.body);
      res.status(201).json(dto);
    } catch (err) { next(err); }
  },
  login: async (req, res, next) => {
    try {
      const result = await AuthService.login(req.body);
      res.json(result);
    } catch (err) { next(err); }
  },
  current: async (req, res, next) => {
    try {
      // req.user es DTO desde middleware current
      res.json({ user: req.user });
    } catch (err) { next(err); }
  },
  forgot: async (req, res, next) => {
    try {
      await AuthService.sendResetPassword(req.body.email);
      res.json({ ok: true });
    } catch (err) { next(err); }
  },
  reset: async (req, res, next) => {
    try {
      const { token, newPassword } = req.body;
      await AuthService.resetPassword(token, newPassword);
      res.json({ ok: true });
    } catch (err) { next(err); }
  }
};
