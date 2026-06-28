const express = require('express');
const router = express.Router();
const { getProducts, getProductById, createProduct } = require('../controllers/productController');
const { protect, admin } = require('../middleware/authMiddleware'); // Middleware import kiya

// GET public rahega, lekin POST sirf admin ke liye secure hoga
router.route('/')
  .get(getProducts)
  .post(protect, admin, createProduct); 

router.route('/:id').get(getProductById);

module.exports = router;