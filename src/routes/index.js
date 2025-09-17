const express = require('express');
const router = express.Router();
const authRoutes = require('./auth.routes');
const productRoutes = require('./product.routes');
const cartRoutes = require('./cart.routes');
const purchaseController = require('../controllers/purchaseController');
const current = require('../middlewares/current');

router.use('/auth', authRoutes);
router.use('/products', productRoutes);
router.use('/carts', cartRoutes);
// checkout
router.post('/carts/:cartId/checkout', current, purchaseController.checkout);

module.exports = router;
