const express = require('express');
const router = express.Router();
const { listUsers } = require('../controllers/userController');
const authenticate = require('../middleware/authMiddleware');
const adminOnly = require('../middleware/adminMiddleware');

router.get('/', authenticate, adminOnly, listUsers);

module.exports = router;
