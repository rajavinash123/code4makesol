const Product = require('../models/Product');
const { validationResult } = require('express-validator');

const listProducts = async (req, res) => {
  try {
    const products = await Product.findAll();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const createProduct = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(422).json({ errors: errors.array() });

    const { title, description, price, stock, category, file_url } = req.body;
    const product = await Product.create({ title, description, price, stock, category, file_url: file_url || req.file?.path, thumbnail: req.file?.path });
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const getProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ message: 'Not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const updateProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ message: 'Not found' });
    const { title, description, price, stock, category, file_url } = req.body;
    await product.update({ title, description, price, stock, category, file_url: file_url || product.file_url, thumbnail: req.file?.path || product.thumbnail });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ message: 'Not found' });
    await product.destroy();
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { listProducts, createProduct, getProduct, updateProduct, deleteProduct };
