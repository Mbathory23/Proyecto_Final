const Cart = require('../../models/Cart');

class CartDAO {
  async create(data){ return Cart.create(data); }
  async findById(id){ return Cart.findById(id).populate('products.product'); }
  async findByUser(userId){ return Cart.findOne({ user: userId }).populate('products.product'); }
  async update(id, data){ return Cart.findByIdAndUpdate(id, data, { new: true }); }
}

module.exports = new CartDAO();
