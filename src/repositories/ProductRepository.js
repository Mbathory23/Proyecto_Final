const productDAO = require('../daos/mongo/ProductDAO');

class ProductRepository {
  async createProduct(payload){
    if (payload.price <= 0) throw new Error('Price must be positive');
    return productDAO.create(payload);
  }
  async getById(id){ return productDAO.findById(id); }
  async list(query, options){ return productDAO.find(query, options); }
  async update(id, data){ return productDAO.update(id, data); }
  async delete(id){ return productDAO.delete(id); }
}

module.exports = new ProductRepository();
