const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });
const { listProducts, createProduct, getProduct, updateProduct, deleteProduct } = require('../controllers/productController');
const authenticate = require('../middleware/authMiddleware');
const adminOnly = require('../middleware/adminMiddleware');

router.get('/', listProducts);
router.get('/:id', getProduct);
router.post('/', authenticate, adminOnly, upload.single('image'), [
  body('title').isLength({ min: 2 }).trim().escape(),
  body('price').isFloat({ gt: 0 })
], createProduct);
router.put('/:id', authenticate, adminOnly, upload.single('image'), updateProduct);
router.delete('/:id', authenticate, adminOnly, deleteProduct);

module.exports = router;
