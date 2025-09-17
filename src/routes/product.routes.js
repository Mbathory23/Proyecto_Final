const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const current = require('../middlewares/current');
const authorize = require('../middlewares/authorize');

router.post('/', current, authorize(['admin']), productController.create);
router.put('/:id', current, authorize(['admin']), productController.update);
router.delete('/:id', current, authorize(['admin']), productController.remove);
router.get('/', productController.list);
router.get('/:id', productController.getById);

module.exports = router;
