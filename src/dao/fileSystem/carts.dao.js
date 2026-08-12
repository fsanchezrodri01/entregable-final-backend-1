const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'carts.json');

class CartFSDAO {
  async read() {
    try {
      const data = await fs.promises.readFile(filePath, 'utf-8');
      return JSON.parse(data);
    } catch (error) {
      if (error.code === 'ENOENT') {
        await fs.promises.writeFile(filePath, '[]');
        return [];
      }
      throw error;
    }
  }

  async write(data) {
    await fs.promises.writeFile(filePath, JSON.stringify(data, null, 2));
  }

  async getAll() {
    return this.read();
  }

  async getById(id) {
    const data = await this.read();
    return data.find((item) => item.id === id);
  }

  async add(cart) {
    const data = await this.read();
    data.push(cart);
    await this.write(data);
    return cart;
  }

  async update(id, cart) {
    const data = await this.read();
    const index = data.findIndex((item) => item.id === id);
    if (index === -1) return null;
    data[index] = { ...data[index], ...cart, id };
    await this.write(data);
    return data[index];
  }
}

module.exports = CartFSDAO;
