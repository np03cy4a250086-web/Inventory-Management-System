const sequelize = require('../config/database');
const User = require('./User');
const Supplier = require('./Supplier');
const Product = require('./Product');

// A supplier can supply many products; a product belongs to exactly one
// supplier. If a supplier is deleted, its products' supplierId is
// restricted so bakery inventory records are never silently orphaned or
// deleted without the administrator deciding what happens to them.
Supplier.hasMany(Product, {
  foreignKey: 'supplierId',
  as: 'products',
  onDelete: 'RESTRICT',
  onUpdate: 'CASCADE',
});
Product.belongsTo(Supplier, {
  foreignKey: 'supplierId',
  as: 'supplier',
  onDelete: 'RESTRICT',
  onUpdate: 'CASCADE',
});

/**
 * Creates tables if they do not already exist. This never drops or
 * overwrites existing data, and it never inserts any rows itself -
 * the database starts, and stays, completely empty until the
 * administrator creates records through the application.
 */
async function initDatabase() {
  await sequelize.authenticate();
  await sequelize.sync(); // no { force: true } / { alter: true } - data persists
}

module.exports = {
  sequelize,
  User,
  Supplier,
  Product,
  initDatabase,
};
