const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const PRODUCT_CATEGORIES = [
  'Bread',
  'Cakes',
  'Pastries',
  'Cookies',
  'Muffins',
  'Donuts',
  'Pies',
  'Desserts',
  'Sandwiches',
  'Other',
];

const Product = sequelize.define(
  'Product',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: { msg: 'Product name is required' },
      },
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    category: {
      type: DataTypes.ENUM(...PRODUCT_CATEGORIES),
      allowNull: false,
      validate: {
        notEmpty: { msg: 'Category is required' },
      },
    },
    price: {
      type: DataTypes.FLOAT,
      allowNull: false,
      validate: {
        notNull: { msg: 'Price is required' },
        isFloat: { msg: 'Price must be a number' },
        min: { args: [0], msg: 'Price cannot be negative' },
      },
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        notNull: { msg: 'Quantity is required' },
        isInt: { msg: 'Quantity must be a whole number' },
        min: { args: [0], msg: 'Quantity cannot be negative' },
      },
    },
    // Stores only the filename saved by multer; the client builds the full
    // /uploads/<image> URL. Never a raw external text URL.
    image: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    supplierId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'suppliers',
        key: 'id',
      },
    },
  },
  {
    tableName: 'products',
    timestamps: true,
  }
);

Product.CATEGORIES = PRODUCT_CATEGORIES;

module.exports = Product;
