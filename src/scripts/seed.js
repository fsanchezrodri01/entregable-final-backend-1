require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/product.model');

async function seedProducts() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://admin:gi%2A6TkYF4Mu2Tc@localhost:27017/ecommerce?authSource=admin');

    await Product.deleteMany({});

    const products = [
      {
        title: 'Vaso de vidrio',
        description: 'Lorem Ipsum...',
        category: 'hogar',
        price: 5000,
        code: 'hJ2983h92',
        stock: 15,
        status: true,
        thumbnails: ['https://example.com/vaso.jpg'],
      },
      {
        title: 'Celular Motorola',
        description: 'Lorem Ipsum...',
        category: 'tecnologia',
        price: 150000,
        code: 'mA9281x12',
        stock: 9,
        status: true,
        thumbnails: ['https://example.com/celular.jpg'],
      },
      {
        title: 'Notebook Lenovo',
        description: 'Lorem Ipsum...',
        category: 'computacion',
        price: 320000,
        code: 'nL4572q98',
        stock: 6,
        status: true,
        thumbnails: ['https://example.com/notebook.jpg'],
      },
    ];

    await Product.insertMany(products);
    console.log('Productos de prueba cargados con éxito');
    process.exit(0);
  } catch (error) {
    console.error('Error cargando productos:', error);
    process.exit(1);
  }
}

seedProducts();
