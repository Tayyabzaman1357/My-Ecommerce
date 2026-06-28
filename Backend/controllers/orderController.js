const Order = require('../models/orderModel');
const Product = require('../models/productModel'); // 1. Product Model import karna zaroori hai

// @desc    Create new order & Decrease Stock
// @route   POST /api/orders
// @access  Private
const addOrderItems = async (req, res) => {
  try {
    const { orderItems, shippingAddress, totalPrice } = req.body;

    if (orderItems && orderItems.length === 0) {
      return res.status(400).json({ message: 'No order items' });
    } else {
      const order = new Order({
        user: req.user._id,
        orderItems,
        shippingAddress,
        totalPrice,
      });

      const createdOrder = await order.save();

      // 2. Stock Kam karne ki logic: Har item par loop chalao aur stock minus karo
      for (const item of orderItems) {
        const product = await Product.findById(item.product);
        if (product) {
          product.stock = product.stock - item.qty; // Stock minus kiya
          await product.save(); // Database mein save kiya
        }
      }

      res.status(201).json(createdOrder);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { addOrderItems, getMyOrders };