const express = require('express');
const CartMongoDAO = require('../dao/mongodb/cartMongo.dao');
const asyncHandler = require('../middleware/asyncHandler');

const router = express.Router();
const cartDao = new CartMongoDAO();

router.post(
  '/',
  asyncHandler(async (req, res) => {
    const cart = await cartDao.create();
    res.status(201).json({ status: 'success', payload: cart });
  })
);

router.get(
  '/:cid',
  asyncHandler(async (req, res) => {
    const cart = await cartDao.getById(req.params.cid);

    if (!cart) {
      return res.status(404).json({ status: 'error', message: 'Carrito no encontrado' });
    }

    res.json({ status: 'success', payload: cart });
  })
);

router.post(
  '/:cid/products/:pid',
  asyncHandler(async (req, res) => {
    const cart = await cartDao.addProduct(req.params.cid, req.params.pid);

    if (!cart) {
      return res.status(404).json({ status: 'error', message: 'Carrito no encontrado' });
    }

    res.status(200).json({ status: 'success', payload: cart });
  })
);

router.delete(
  '/:cid/products/:pid',
  asyncHandler(async (req, res) => {
    const cart = await cartDao.deleteProduct(req.params.cid, req.params.pid);

    if (!cart) {
      return res.status(404).json({ status: 'error', message: 'Carrito no encontrado' });
    }

    res.json({ status: 'success', payload: cart });
  })
);

router.put(
  '/:cid',
  asyncHandler(async (req, res) => {
    const cart = await cartDao.updateCart(req.params.cid, req.body.products || []);

    if (!cart) {
      return res.status(404).json({ status: 'error', message: 'Carrito no encontrado' });
    }

    res.json({ status: 'success', payload: cart });
  })
);

router.put(
  '/:cid/products/:pid',
  asyncHandler(async (req, res) => {
    const { quantity } = req.body;

    if (!Number.isInteger(quantity) || quantity < 1) {
      return res.status(400).json({ status: 'error', message: 'La cantidad debe ser un entero mayor o igual a 1' });
    }

    const cart = await cartDao.updateProductQuantity(req.params.cid, req.params.pid, quantity);

    if (!cart) {
      return res.status(404).json({ status: 'error', message: 'Carrito o producto no encontrado' });
    }

    res.json({ status: 'success', payload: cart });
  })
);

router.delete(
  '/:cid',
  asyncHandler(async (req, res) => {
    const cart = await cartDao.clearCart(req.params.cid);

    if (!cart) {
      return res.status(404).json({ status: 'error', message: 'Carrito no encontrado' });
    }

    res.json({ status: 'success', payload: cart });
  })
);

module.exports = router;
