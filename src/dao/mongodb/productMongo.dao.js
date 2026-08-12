const Product = require("../../models/product.model");

class ProductMongoDAO {
  async getAll({ limit = 10, page = 1, query, sort }) {
    const criteria = {};

    if (query) {
      const isAvailableQuery = query === "true" || query === "false";

      if (isAvailableQuery) {
        criteria.status = query === "true";
      } else {
        criteria.$or = [
          { category: { $regex: query, $options: "i" } },
          { status: query === "available" ? true : { $in: [true, false] } },
        ];
      }
    }

    const sortOption = sort === "desc" ? { price: -1 } : { price: 1 };
    const skip = (page - 1) * limit;

    const [items, totalItems] = await Promise.all([
      Product.find(criteria).sort(sortOption).skip(skip).limit(limit).lean(),
      Product.countDocuments(criteria),
    ]);

    const totalPages = Math.ceil(totalItems / limit) || 1;

    return {
      payload: items,
      totalPages,
      prevPage: page > 1 ? page - 1 : null,
      nextPage: page < totalPages ? page + 1 : null,
      page,
      hasPrevPage: page > 1,
      hasNextPage: page < totalPages,
      prevLink:
        page > 1 ? `/api/products?limit=${limit}&page=${page - 1}` : null,
      nextLink:
        page < totalPages
          ? `/api/products?limit=${limit}&page=${page + 1}`
          : null,
      totalItems,
    };
  }

  async getById(pid) {
    return Product.findById(pid).lean();
  }

  async create(data) {
    const product = await Product.create(data);
    return product;
  }

  async update(pid, data) {
    return Product.findByIdAndUpdate(pid, data, {
      new: true,
      runValidators: true,
    });
  }

  async delete(pid) {
    return Product.findByIdAndDelete(pid);
  }
}

module.exports = ProductMongoDAO;
