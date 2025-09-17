const Product = require('../../models/Product');

class ProductDAO {
  async create(data){ return Product.create(data); }
  async findById(id){ return Product.findById(id); }
  async find(query = {}, options = {}){
    return Product.find(query)
      .skip(options.skip || 0)
      .limit(options.limit || 0)
      .sort(options.sort || {});
  }
  async update(id, data){ return Product.findByIdAndUpdate(id, data, { new: true }); }
  async delete(id){ return Product.findByIdAndDelete(id); }
}

module.exports = new ProductDAO();
