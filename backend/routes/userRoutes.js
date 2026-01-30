const express = require('express');
const router = express.Router();
const { listUsers, updateUserRole } = require('../controllers/userController');
const authenticate = require('../middleware/authMiddleware');
const adminOnly = require('../middleware/adminMiddleware');

router.get('/', authenticate, adminOnly, listUsers);
router.post('/update', authenticate, adminOnly, updateUserRole);

module.exports = router;
