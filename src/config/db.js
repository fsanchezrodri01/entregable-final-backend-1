const mongoose = require('mongoose');

const mongoUri = process.env.MONGO_URI || 'mongodb://admin:gi%2A6TkYF4Mu2Tc@localhost:27017/ecommerce?authSource=admin';

async function connectDB() {
  try {
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log('Conexión a MongoDB establecida');
  } catch (error) {
    console.error('Error de conexión a MongoDB:', error.message);
    throw error;
  }
}

module.exports = connectDB;
