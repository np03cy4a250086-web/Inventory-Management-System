const { Op } = require('sequelize');
const fs = require('fs');
const path = require('path');
const { Product, Supplier } = require('../models');

const LOW_STOCK_THRESHOLD = 5;
const VALID_SORT_FIELDS = ['name', 'price', 'quantity'];

function deleteImageFile(filename) {
  if (!filename) return;
  const filePath = path.join(__dirname, '..', 'uploads', filename);
  fs.unlink(filePath, () => {}); // best-effort cleanup, ignore if missing
}

// GET /api/products?search=&supplierId=&sortBy=&order=
async function getProducts(req, res, next) {
  try {
    const { search, supplierId, sortBy, order } = req.query;
    const where = {};

    if (search && search.trim()) {
      where.name = { [Op.like]: `%${search.trim()}%` };
    }
    if (supplierId) {
      where.supplierId = supplierId;
    }

    let orderClause = [['createdAt', 'DESC']];
    if (sortBy && VALID_SORT_FIELDS.includes(sortBy)) {
      const direction = order && order.toUpperCase() === 'DESC' ? 'DESC' : 'ASC';
      orderClause = [[sortBy, direction]];
    }

    const products = await Product.findAll({
      where,
      include: [{ model: Supplier, as: 'supplier', attributes: ['id', 'companyName'] }],
      order: orderClause,
    });

    const withFlags = products.map((p) => ({
      ...p.toJSON(),
      isLowStock: p.quantity < LOW_STOCK_THRESHOLD,
    }));

    res.json({ success: true, products: withFlags });
  } catch (error) {
    next(error);
  }
}

// GET /api/products/categories
function getCategories(req, res) {
  res.json({ success: true, categories: Product.CATEGORIES });
}

// GET /api/products/:id
async function getProductById(req, res, next) {
  try {
    const product = await Product.findByPk(req.params.id, {
      include: [{ model: Supplier, as: 'supplier' }],
    });
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.json({
      success: true,
      product: { ...product.toJSON(), isLowStock: product.quantity < LOW_STOCK_THRESHOLD },
    });
  } catch (error) {
    next(error);
  }
}

// POST /api/products (multipart/form-data, field name: image)
async function createProduct(req, res, next) {
  try {
    const { name, description, category, price, quantity, supplierId } = req.body;

    const supplier = await Supplier.findByPk(supplierId);
    if (!supplier) {
      if (req.file) deleteImageFile(req.file.filename);
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: [{ field: 'supplierId', message: 'Selected supplier does not exist' }],
      });
    }

    const product = await Product.create({
      name,
      description,
      category,
      price,
      quantity,
      supplierId,
      image: req.file ? req.file.filename : null,
    });

    res.status(201).json({ success: true, message: 'Product added successfully', product });
  } catch (error) {
    if (req.file) deleteImageFile(req.file.filename);
    next(error);
  }
}

// PUT /api/products/:id (multipart/form-data, field name: image, optional)
async function updateProduct(req, res, next) {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      if (req.file) deleteImageFile(req.file.filename);
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    const { name, description, category, price, quantity, supplierId } = req.body;

    if (supplierId) {
      const supplier = await Supplier.findByPk(supplierId);
      if (!supplier) {
        if (req.file) deleteImageFile(req.file.filename);
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: [{ field: 'supplierId', message: 'Selected supplier does not exist' }],
        });
      }
    }

    const previousImage = product.image;
    const updates = { name, description, category, price, quantity, supplierId };
    if (req.file) {
      updates.image = req.file.filename;
    }

    await product.update(updates);

    if (req.file && previousImage) {
      deleteImageFile(previousImage); // replace old image, don't leave orphan files
    }

    res.json({ success: true, message: 'Product updated successfully', product });
  } catch (error) {
    if (req.file) deleteImageFile(req.file.filename);
    next(error);
  }
}

// DELETE /api/products/:id
async function deleteProduct(req, res, next) {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    const imageToDelete = product.image;
    await product.destroy();
    deleteImageFile(imageToDelete);

    res.json({ success: true, message: 'Product deleted successfully' });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getProducts,
  getCategories,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  LOW_STOCK_THRESHOLD,
};
