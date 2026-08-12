const express = require('express');
const ProductMongoDAO = require('../dao/mongodb/productMongo.dao');
const asyncHandler = require('../middleware/asyncHandler');

const router = express.Router();
const productDao = new ProductMongoDAO();

router.get(
  '/',
  asyncHandler(async (req, res) => {
    const { limit = 10, page = 1, query, sort } = req.query;

    const parsedLimit = Number(limit);
    const parsedPage = Number(page);

    const result = await productDao.getAll({
      limit: parsedLimit || 10,
      page: parsedPage || 1,
      query,
      sort,
    });

    res.json({
      status: 'success',
      ...result,
    });
  })
);

router.get(
  '/:pid',
  asyncHandler(async (req, res) => {
    const product = await productDao.getById(req.params.pid);

    if (!product) {
      return res.status(404).json({ status: 'error', message: 'Producto no encontrado' });
    }

    res.json({ status: 'success', payload: product });
  })
);

router.post(
  '/',
  asyncHandler(async (req, res) => {
    const productData = {
      title: req.body.title,
      description: req.body.description,
      category: req.body.category,
      price: req.body.price,
      code: req.body.code,
      stock: req.body.stock,
      status: req.body.status ?? true,
      thumbnails: req.body.thumbnails || [],
    };

    const product = await productDao.create(productData);
    req.io.emit('productCreated', product);
    res.status(201).json({ status: 'success', payload: product });
  })
);

router.put(
  '/:pid',
  asyncHandler(async (req, res) => {
    const updated = await productDao.update(req.params.pid, req.body);

    if (!updated) {
      return res.status(404).json({ status: 'error', message: 'Producto no encontrado' });
    }

    req.io.emit('productUpdated', updated);
    res.json({ status: 'success', payload: updated });
  })
);

router.delete(
  '/:pid',
  asyncHandler(async (req, res) => {
    const deleted = await productDao.delete(req.params.pid);

    if (!deleted) {
      return res.status(404).json({ status: 'error', message: 'Producto no encontrado' });
    }

    req.io.emit('productDeleted', req.params.pid);
    res.json({ status: 'success', payload: deleted });
  })
);

module.exports = router;
