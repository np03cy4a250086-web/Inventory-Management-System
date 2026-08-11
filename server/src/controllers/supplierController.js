const { Op } = require('sequelize');
const { Supplier, Product } = require('../models');

// GET /api/suppliers?search=
async function getSuppliers(req, res, next) {
  try {
    const { search } = req.query;
    const where = {};
    if (search && search.trim()) {
      where.companyName = { [Op.like]: `%${search.trim()}%` };
    }

    const suppliers = await Supplier.findAll({
      where,
      order: [['companyName', 'ASC']],
    });

    res.json({ success: true, suppliers });
  } catch (error) {
    next(error);
  }
}

// GET /api/suppliers/:id
async function getSupplierById(req, res, next) {
  try {
    const supplier = await Supplier.findByPk(req.params.id, {
      include: [{ model: Product, as: 'products' }],
    });
    if (!supplier) {
      return res.status(404).json({ success: false, message: 'Supplier not found' });
    }
    res.json({ success: true, supplier });
  } catch (error) {
    next(error);
  }
}

// POST /api/suppliers
async function createSupplier(req, res, next) {
  try {
    const { companyName, contactPerson, email, phone, address } = req.body;
    const supplier = await Supplier.create({ companyName, contactPerson, email, phone, address });
    res.status(201).json({ success: true, message: 'Supplier added successfully', supplier });
  } catch (error) {
    next(error);
  }
}

// PUT /api/suppliers/:id
async function updateSupplier(req, res, next) {
  try {
    const supplier = await Supplier.findByPk(req.params.id);
    if (!supplier) {
      return res.status(404).json({ success: false, message: 'Supplier not found' });
    }

    const { companyName, contactPerson, email, phone, address } = req.body;
    await supplier.update({ companyName, contactPerson, email, phone, address });

    res.json({ success: true, message: 'Supplier updated successfully', supplier });
  } catch (error) {
    next(error);
  }
}

// DELETE /api/suppliers/:id
async function deleteSupplier(req, res, next) {
  try {
    const supplier = await Supplier.findByPk(req.params.id);
    if (!supplier) {
      return res.status(404).json({ success: false, message: 'Supplier not found' });
    }

    const productCount = await Product.count({ where: { supplierId: supplier.id } });
    if (productCount > 0) {
      return res.status(400).json({
        success: false,
        message: `Cannot delete this supplier because it still supplies ${productCount} product(s). Reassign or delete those products first.`,
      });
    }

    await supplier.destroy();
    res.json({ success: true, message: 'Supplier deleted successfully' });
  } catch (error) {
    next(error);
  }
}

module.exports = { getSuppliers, getSupplierById, createSupplier, updateSupplier, deleteSupplier };
