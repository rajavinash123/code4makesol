const bcrypt = require('bcrypt');
const { signToken } = require('../config/jwt');
const User = require('../models/User');
const { validationResult } = require('express-validator');

const register = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(422).json({ errors: errors.array() });

    const { name, email, password, role, adminCode } = req.body;
    const existing = await User.findOne({ where: { email } });
    if (existing) return res.status(409).json({ message: 'Email already registered' });
      // If requesting to create an admin account, require a valid admin signup code
      let finalRole = 'user';
      if (role === 'admin') {
        const expected = process.env.ADMIN_SIGNUP_CODE;
        if (!expected || !adminCode || adminCode !== expected) {
          return res.status(403).json({ message: 'Invalid admin signup code' });
        }
        finalRole = 'admin';
      }

      const hash = await bcrypt.hash(password, 12);
      const user = await User.create({ name, email, password: hash, role: finalRole });
    const token = signToken({ id: user.id, email: user.email, role: user.role });
    res.status(201).json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

const login = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(422).json({ errors: errors.array() });

    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
    const token = signToken({ id: user.id, email: user.email, role: user.role });
    res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};



module.exports = { register, login };
