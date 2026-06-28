const mongoose = require('mongoose');

const productSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Product description is required'],
    },
    price: {
      type: Number,
      required: [true, 'Product price is required'],
      default: 0.0,
    },
    category: {
      type: String,
      required: [true, 'Product category is required'],
    },
    stock: {
      type: Number,
      required: [true, 'Product stock quantity is required'],
      default: 0,
    },
    images: [
      {
        type: String, // Yahan images ke URLs save honge
        required: true,
      },
    ],
    ratings: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true, // Yeh automatic 'createdAt' aur 'updatedAt' fields bana dega
  }
);

const Product = mongoose.model('Product', productSchema);

module.exports = Product;