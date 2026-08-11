const { Op } = require('sequelize');
const { Product, Supplier } = require('../models');
const { LOW_STOCK_THRESHOLD } = require('./productController');

// GET /api/dashboard/summary
async function getSummary(req, res, next) {
  try {
    const [totalProducts, totalSuppliers, lowStockProducts, allProducts, recentProducts, recentSuppliers] =
      await Promise.all([
        Product.count(),
        Supplier.count(),
        Product.count({ where: { quantity: { [Op.lt]: LOW_STOCK_THRESHOLD } } }),
        Product.findAll({ attributes: ['price', 'quantity'] }),
        Product.findAll({
          include: [{ model: Supplier, as: 'supplier', attributes: ['id', 'companyName'] }],
          order: [['createdAt', 'DESC']],
          limit: 5,
        }),
        Supplier.findAll({ order: [['createdAt', 'DESC']], limit: 5 }),
      ]);

    const totalInventoryValue = allProducts.reduce(
      (sum, p) => sum + p.price * p.quantity,
      0
    );

    res.json({
      success: true,
      summary: {
        totalProducts,
        totalSuppliers,
        lowStockProducts,
        totalInventoryValue: Math.round(totalInventoryValue * 100) / 100,
      },
      recentProducts,
      recentSuppliers,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = { getSummary };
