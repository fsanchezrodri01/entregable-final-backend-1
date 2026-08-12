const express = require('express');
const Product = require('../models/product.model');
const Cart = require('../models/cart.model');

const router = express.Router();

router.get('/products', async (req, res) => {
  const { limit = 10, page = 1, query, sort } = req.query;

  const filters = {};
  if (query) {
    filters.$or = [
      { category: { $regex: query, $options: 'i' } },
      { title: { $regex: query, $options: 'i' } },
    ];
  }

  const sortOption = sort === 'desc' ? { price: -1 } : { price: 1 };
  const totalProducts = await Product.countDocuments(filters);
  const totalPages = Math.max(1, Math.ceil(totalProducts / Number(limit || 10)));
  const currentPage = Number(page) || 1;

  const products = await Product.find(filters)
    .sort(sortOption)
    .skip((currentPage - 1) * Number(limit || 10))
    .limit(Number(limit || 10))
    .lean();

  res.render('products', {
    products,
    currentPage,
    totalPages,
    hasPrev: currentPage > 1,
    hasNext: currentPage < totalPages,
    prevPage: currentPage > 1 ? currentPage - 1 : null,
    nextPage: currentPage < totalPages ? currentPage + 1 : null,
    title: 'Listado de productos',
  });
});

router.get('/products/:pid', async (req, res) => {
  const product = await Product.findById(req.params.pid).lean();

  if (!product) {
    return res.status(404).render('error', { message: 'Producto no encontrado' });
  }

  res.render('productDetail', { product, title: product.title });
});

router.get('/carts/:cid', async (req, res) => {
  const cart = await Cart.findById(req.params.cid).populate('products.product').lean();

  if (!cart) {
    return res.status(404).render('error', { message: 'Carrito no encontrado' });
  }

  res.render('cart', { cart, title: `Carrito ${cart._id}` });
});

module.exports = router;
