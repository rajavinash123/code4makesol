const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { listBlogs, createBlog, updateBlog, deleteBlog } = require('../controllers/blogController');
const authenticate = require('../middleware/authMiddleware');
const adminOnly = require('../middleware/adminMiddleware');

router.get('/', listBlogs);
router.post('/', authenticate, adminOnly, [body('title').isLength({ min: 3 }).trim().escape(), body('content').isLength({ min: 10 })], createBlog);
router.put('/:id', authenticate, adminOnly, updateBlog);
router.delete('/:id', authenticate, adminOnly, deleteBlog);

module.exports = router;
