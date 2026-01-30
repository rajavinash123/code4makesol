const Order = require('../models/Order');
const OrderItem = require('../models/OrderItem');
const Product = require('../models/Product');
const { validationResult } = require('express-validator');

const createOrder = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(422).json({ errors: errors.array() });

    const { totalAmount, items } = req.body;
    const order = await Order.create({ userId: req.user.id, totalAmount });

    if (Array.isArray(items) && items.length > 0) {
      const toCreate = items.map(i => ({ orderId: order.id, productId: i.productId, quantity: i.quantity || 1, price: i.price }));
      await OrderItem.bulkCreate(toCreate);
    }

    const result = await Order.findByPk(order.id, { include: [{ model: OrderItem, include: [Product] }] });
    res.status(201).json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

const getOrdersForUser = async (req, res) => {
  try {
    const orders = await Order.findAll({ where: { userId: req.user.id }, include: [{ model: OrderItem, include: [Product] }], order: [['createdAt','DESC']] });
    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.findAll({ include: [{ model: OrderItem, include: [Product] }], order: [['createdAt','DESC']] });
    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

const payOrder = async (req, res) => {
  try {
    const order = await Order.findByPk(req.params.id, { include: [{ model: OrderItem, include: [Product] }] });
    if (!order) return res.status(404).json({ message: 'Not found' });
    if (order.userId !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
    order.status = 'paid';
    await order.save();
    res.json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { createOrder, getOrdersForUser, getAllOrders, payOrder };
