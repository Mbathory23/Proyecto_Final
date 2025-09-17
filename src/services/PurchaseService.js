const TicketRepository = require('../repositories/TicketRepository');
const ProductRepository = require('../repositories/ProductRepository');
const CartRepository = require('../repositories/CartRepository');
const { v4: uuidv4 } = require('uuid');

class PurchaseService {
  async purchaseCart(cartId, purchaserId){
    const cart = await CartRepository.findById(cartId);
    if (!cart) throw new Error('Cart not found');
    let amount = 0;
    const notPurchased = [];

    for (const item of cart.products){
      const prod = await ProductRepository.getById(item.product._id || item.product);
      if (!prod) { notPurchased.push(item); continue; }
      if (prod.stock >= item.quantity){
        await ProductRepository.update(prod._id, { stock: prod.stock - item.quantity });
        amount += prod.price * item.quantity;
      } else {
        notPurchased.push(item);
      }
    }

    let ticket = null;
    if (amount > 0){
      const code = uuidv4();
      ticket = await TicketRepository.create({ code, amount, purchaser: purchaserId });
      // Guardar sólo los no comprados en el carrito
      cart.products = notPurchased;
      await CartRepository.update(cart._id, { products: notPurchased });
    }

    return { ticket, notPurchased };
  }
}

module.exports = new PurchaseService();
