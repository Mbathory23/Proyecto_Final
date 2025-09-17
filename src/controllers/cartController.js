/*const CartRepository = require('../repositories/CartRepository');
const ProductRepository = require('../repositories/ProductRepository');

module.exports = {
  addProduct: async (req, res, next) => {
    try {
      const { cartId } = req.params;
      const { productId, quantity } = req.body;
      let cart = await CartRepository.findById(cartId);
      if (!cart) return res.status(404).json({ error: 'Cart not found' });
      // Verificar que el usuario que llama sea dueño del carrito (req.user.id)
      if (req.user.id !== cart.user.toString()) return res.status(403).json({ error: 'Forbidden' });
      // Si producto ya está, sumar cantidad
      const existing = cart.products.find(p => p.product._id.toString() === productId);
      if (existing) existing.quantity += quantity || 1;
      else cart.products.push({ product: productId, quantity: quantity || 1 });
      await CartRepository.update(cart._id, { products: cart.products });
      res.json(cart);
    } catch (err) { next(err); }
  },
  getCart: async (req, res, next) => {
    try {
      const cart = await CartRepository.findById(req.params.cartId);
      if (!cart) return res.status(404).json({ error: 'Cart not found' });
      // Si no admin, verificar dueño
      if (req.user.role !== 'admin' && req.user.id !== cart.user.toString()) return res.status(403).json({ error: 'Forbidden' });
      res.json(cart);
    } catch (err) { next(err); }
  }
};*/

// src/controllers/cartController.js
const CartRepository = require('../repositories/CartRepository');
const ProductRepository = require('../repositories/ProductRepository');
const Cart = require('../models/Cart'); // fallback si tu repo no tiene create

module.exports = {
  // POST /api/carts
  createCart: async (req, res, next) => {
    try {
      const payload = { user: req.user.id, products: [] };

      let cart;
      if (typeof CartRepository.create === 'function') {
        cart = await CartRepository.create(payload);
      } else {
        cart = await Cart.create(payload); // fallback
      }

      return res.status(201).json({ message: 'Cart created', cart });
    } catch (err) {
      next(err);
    }
  },

  // GET /api/carts/:cartId
  getCart: async (req, res, next) => {
    try {
      const cart = await CartRepository.findById(req.params.cartId);
      if (!cart) return res.status(404).json({ error: 'Cart not found' });

      // Si no admin, verificar dueño
      if (req.user.role !== 'admin' && req.user.id !== cart.user.toString()) {
        return res.status(403).json({ error: 'Forbidden' });
      }

      res.json(cart);
    } catch (err) {
      next(err);
    }
  },

  // POST /api/carts/:cartId/product/:productId
  addProduct: async (req, res, next) => {
    try {
      const { cartId, productId } = req.params;
      const { quantity } = req.body;

      let cart = await CartRepository.findById(cartId);
      if (!cart) return res.status(404).json({ error: 'Cart not found' });

      // Verificar dueño
      if (req.user.id !== cart.user.toString()) {
        return res.status(403).json({ error: 'Forbidden' });
      }

      // (Opcional) validar que el producto exista
      if (typeof ProductRepository.findById === 'function') {
        const prod = await ProductRepository.findById(productId);
        if (!prod) return res.status(404).json({ error: 'Product not found' });
      }

      // Si producto ya está, sumar cantidad
      const existing = cart.products.find(p => {
        const pid = p.product._id ? p.product._id.toString() : p.product.toString();
        return pid === productId;
      });

      if (existing) existing.quantity += Number(quantity) || 1;
      else cart.products.push({ product: productId, quantity: Number(quantity) || 1 });

      await CartRepository.update(cart._id, { products: cart.products });
      res.json({ message: 'Product added', cart });
    } catch (err) {
      next(err);
    }
  },

  // DELETE /api/carts/:cartId/product/:productId
  removeProduct: async (req, res, next) => {
    try {
      const { cartId, productId } = req.params;
      let cart = await CartRepository.findById(cartId);
      if (!cart) return res.status(404).json({ error: 'Cart not found' });

      if (req.user.role !== 'admin' && req.user.id !== cart.user.toString()) {
        return res.status(403).json({ error: 'Forbidden' });
      }

      const before = cart.products.length;
      cart.products = cart.products.filter(p => {
        const pid = p.product._id ? p.product._id.toString() : p.product.toString();
        return pid !== productId;
      });

      if (cart.products.length === before) {
        return res.status(404).json({ error: 'Product not found in cart' });
      }

      await CartRepository.update(cart._id, { products: cart.products });
      res.json({ message: 'Product removed', cart });
    } catch (err) {
      next(err);
    }
  },

  // DELETE /api/carts/:cartId
  clearCart: async (req, res, next) => {
    try {
      const { cartId } = req.params;
      let cart = await CartRepository.findById(cartId);
      if (!cart) return res.status(404).json({ error: 'Cart not found' });

      if (req.user.role !== 'admin' && req.user.id !== cart.user.toString()) {
        return res.status(403).json({ error: 'Forbidden' });
      }

      cart.products = [];
      await CartRepository.update(cart._id, { products: cart.products });
      res.json({ message: 'Cart cleared', cart });
    } catch (err) {
      next(err);
    }
  },

  // POST /api/carts/:cartId/purchase
  purchase: async (req, res, next) => {
    try {
      const { cartId } = req.params;
      let cart = await CartRepository.findById(cartId);
      if (!cart) return res.status(404).json({ error: 'Cart not found' });

      if (req.user.role !== 'admin' && req.user.id !== cart.user.toString()) {
        return res.status(403).json({ error: 'Forbidden' });
      }

      // Lógica simple de total (si querés validar stock, agregá acá con ProductRepository)
      let amount = 0;
      for (const item of cart.products) {
        const p = item.product.price
          ? item.product // por si viene populado
          : (typeof ProductRepository.findById === 'function'
              ? await ProductRepository.findById(item.product)
              : null);

        if (!p) continue;
        amount += (p.price || 0) * (item.quantity || 1);
      }

      const ticket = {
        code: `T-${Date.now()}`,
        amount,
        purchaser: req.user.email,
        purchase_datetime: new Date()
      };

      // Vaciar carrito tras comprar (opcional)
      cart.products = [];
      await CartRepository.update(cart._id, { products: cart.products });

      res.json({ message: 'Purchase OK', ticket });
    } catch (err) {
      next(err);
    }
  }
};

