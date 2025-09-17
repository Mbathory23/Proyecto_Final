/*const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');
const current = require('../middlewares/current');
const authorize = require('../middlewares/authorize');

router.post('/:cartId/products', current, authorize(['user']), cartController.addProduct);
router.get('/:cartId', current, authorize(['user','admin']), cartController.getCart);

module.exports = router;*/

// src/routes/cart.routes.js
/*const express = require('express');
const router = express.Router();

const cartController = require('../controllers/cartController'); // <- CommonJS
const current = require('../middlewares/current');               // <- exporta una función
const authorize = require('../middlewares/authorize');           // <- exporta una función

// Crear carrito
router.post('/', current, authorize(['user']), cartController.createCart);

// Obtener carrito por ID
router.get('/:cartId', current, authorize(['user','admin']), cartController.getCart);

// Agregar producto al carrito
router.post('/:cartId/product/:productId', current, authorize(['user']), cartController.addProduct);

// Eliminar un producto del carrito
router.delete('/:cartId/product/:productId', current, authorize(['user']), cartController.removeProduct);

// Vaciar carrito
router.delete('/:cartId', current, authorize(['user']), cartController.clearCart);

// Finalizar compra
router.post('/:cartId/purchase', current, authorize(['user']), cartController.purchase);

module.exports = router;*/

// src/routes/cart.routes.js
const express = require('express');
const router = express.Router();

const cartController = require('../controllers/cartController');
const current = require('../middlewares/current');
const authorize = require('../middlewares/authorize');

console.log('cartController keys:', Object.keys(cartController || {}));
console.log('typeof current:', typeof current);
console.log('typeof authorize:', typeof authorize);

router.post('/', current, authorize(['user']), cartController.createCart);
router.get('/:cartId', current, authorize(['user','admin']), cartController.getCart);
router.post('/:cartId/product/:productId', current, authorize(['user']), cartController.addProduct);
router.delete('/:cartId/product/:productId', current, authorize(['user']), cartController.removeProduct);
router.delete('/:cartId', current, authorize(['user']), cartController.clearCart);
router.post('/:cartId/purchase', current, authorize(['user']), cartController.purchase);

module.exports = router;

