const Cart = require("../../models/cart.model");

class CartMongoDAO {
  async create() {
    return Cart.create({ products: [] });
  }

  async getById(cid) {
    return Cart.findById(cid).populate("products.product").lean();
  }

  async addProduct(cid, pid) {
    const cart = await Cart.findById(cid);
    if (!cart) return null;

    const index = cart.products.findIndex(
      (item) => item.product.toString() === pid.toString(),
    );

    if (index >= 0) {
      cart.products[index].quantity += 1;
    } else {
      cart.products.push({ product: pid, quantity: 1 });
    }

    await cart.save();
    return cart;
  }

  async deleteProduct(cid, pid) {
    const cart = await Cart.findById(cid);
    if (!cart) return null;

    cart.products = cart.products.filter(
      (item) => item.product.toString() !== pid.toString(),
    );
    await cart.save();
    return cart;
  }

  async updateCart(cid, products) {
    const cart = await Cart.findById(cid);
    if (!cart) return null;

    cart.products = products;
    await cart.save();
    return cart;
  }

  async updateProductQuantity(cid, pid, quantity) {
    const cart = await Cart.findById(cid);
    if (!cart) return null;

    const item = cart.products.find(
      (product) => product.product.toString() === pid.toString(),
    );
    if (!item) return null;

    item.quantity = quantity;
    await cart.save();
    return cart;
  }

  async clearCart(cid) {
    const cart = await Cart.findById(cid);
    if (!cart) return null;

    cart.products = [];
    await cart.save();
    return cart;
  }
}

module.exports = CartMongoDAO;
