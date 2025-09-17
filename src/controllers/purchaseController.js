const PurchaseService = require('../services/PurchaseService');

module.exports = {
  checkout: async (req, res, next) => {
    try {
      const { cartId } = req.params;
      const purchaserId = req.user.id;
      const result = await PurchaseService.purchaseCart(cartId, purchaserId);
      res.json(result);
    } catch (err) { next(err); }
  }
};
