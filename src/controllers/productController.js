const ProductRepository = require('../repositories/ProductRepository');

module.exports = {
  create: async (req, res, next) => {
    try {
      const prod = await ProductRepository.createProduct(req.body);
      res.status(201).json(prod);
    } catch (err) { next(err); }
  },
  update: async (req, res, next) => {
    try {
      const prod = await ProductRepository.update(req.params.id, req.body);
      res.json(prod);
    } catch (err) { next(err); }
  },
  remove: async (req, res, next) => {
    try {
      await ProductRepository.delete(req.params.id);
      res.json({ ok: true });
    } catch (err) { next(err); }
  },
  list: async (req, res, next) => {
    try {
      const { limit, page, sort, category } = req.query;
      const options = { skip: ((page || 1)-1) * (limit || 0), limit: limit ? parseInt(limit) : 0, sort: sort ? { price: sort === 'asc' ? 1 : -1 } : {} };
      const query = {};
      if (category) query.category = category;
      const prods = await ProductRepository.list(query, options);
      res.json(prods);
    } catch (err) { next(err); }
  },
  getById: async (req, res, next) => {
    try {
      const prod = await ProductRepository.getById(req.params.id);
      if (!prod) return res.status(404).json({ error: 'Not found' });
      res.json(prod);
    } catch (err) { next(err); }
  }
};
