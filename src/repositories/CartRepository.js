const cartDAO = require('../daos/mongo/CartDAO');

class CartRepository {
  async create(payload){ return cartDAO.create(payload); }
  async findById(id){ return cartDAO.findById(id); }
  async findByUser(userId){ return cartDAO.findByUser(userId); }
  async update(id, data){ return cartDAO.update(id, data); }
}

module.exports = new CartRepository();
