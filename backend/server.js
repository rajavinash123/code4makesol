require('dotenv').config();
const express = require('express');
const bcrypt = require('bcrypt');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const xss = require('xss-clean');
const cors = require('cors');
const sequelize = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');
const blogRoutes = require('./routes/blogRoutes');
const userRoutes = require('./routes/userRoutes');
// load models for associations
const User = require('./models/User');
const Order = require('./models/Order');
const OrderItem = require('./models/OrderItem');
const Product = require('./models/Product');

const app = express();

app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(xss());
app.use(cors({ origin: true }));

const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });
app.use(limiter);

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/blogs', blogRoutes);
app.use('/api/users', userRoutes);

app.get('/', (req, res) => res.json({ message: 'API running' }));

const PORT = process.env.PORT || 5000;

const start = async () => {
  try {
    await sequelize.authenticate();
    // define associations
    User.hasMany(Order, { foreignKey: 'userId' });
    Order.belongsTo(User, { foreignKey: 'userId' });
    Order.hasMany(OrderItem, { foreignKey: 'orderId' });
    OrderItem.belongsTo(Order, { foreignKey: 'orderId' });
    Product.hasMany(OrderItem, { foreignKey: 'productId' });
    OrderItem.belongsTo(Product, { foreignKey: 'productId' });

    await sequelize.sync({ alter: true });

    // Ensure there's a usable admin account. If none exists and ADMIN_EMAIL/ADMIN_PASSWORD
    // are provided in env, create one. If an admin exists but has a plaintext password
    // matching ADMIN_PASSWORD, re-hash it to secure the account.
    const ensureAdmin = async () => {
      try {
        const admin = await User.findOne({ where: { role: 'admin' } });
        if (admin) {
          if (admin.password && admin.password.length < 60 && process.env.ADMIN_PASSWORD && admin.password === process.env.ADMIN_PASSWORD) {
            const hashed = await bcrypt.hash(process.env.ADMIN_PASSWORD, 12);
            admin.password = hashed;
            await admin.save();
            console.log('Updated existing admin password to hashed value');
          } else {
            console.log('Admin user exists');
          }
        } else if (process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD) {
          const hashed = await bcrypt.hash(process.env.ADMIN_PASSWORD, 12);
          await User.create({ name: 'Administrator', email: process.env.ADMIN_EMAIL, password: hashed, role: 'admin' });
          console.log('Created admin user from ADMIN_EMAIL/ADMIN_PASSWORD');
        } else {
          console.log('No admin user found and no ADMIN_EMAIL/ADMIN_PASSWORD provided to seed one');
        }
      } catch (err) {
        console.error('Failed to ensure admin user', err);
      }
    };

    await ensureAdmin();

    const server = app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    server.on('error', (err) => {
      if (err.code === 'EADDRINUSE') {
        console.error(`Port ${PORT} in use — choose a different PORT or stop the process using it.`);
        process.exit(1);
      }
      throw err;
    });
  } catch (err) {
    console.error('Failed to start server', err);
    process.exit(1);
  }
};

start();
