const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'products.json');

class ProductFSDAO {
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
    const data = await this.read();
    return data;
  }

  async getById(id) {
    const data = await this.read();
    return data.find((item) => item.id === id);
  }

  async add(product) {
    const data = await this.read();
    data.push(product);
    await this.write(data);
    return product;
  }

  async update(id, updatedProduct) {
    const data = await this.read();
    const index = data.findIndex((item) => item.id === id);
    if (index === -1) return null;
    data[index] = { ...data[index], ...updatedProduct, id };
    await this.write(data);
    return data[index];
  }

  async delete(id) {
    const data = await this.read();
    const filtered = data.filter((item) => item.id !== id);
    await this.write(filtered);
    return filtered;
  }
}

module.exports = ProductFSDAO;
