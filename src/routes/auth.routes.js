const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const current = require('../middlewares/current');

router.post('/register', authController.register);
router.post('/login', authController.login);
router.get('/current', current, authController.current);
router.post('/forgot', authController.forgot);
router.post('/reset', authController.reset);

module.exports = router;
