const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Product = sequelize.define('Product', {
  id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
  title: { type: DataTypes.STRING(200), allowNull: false },
  description: { type: DataTypes.TEXT },
  price: { type: DataTypes.DECIMAL(10,2), allowNull: false },
  stock: { type: DataTypes.INTEGER.UNSIGNED, defaultValue: 0 },
  thumbnail: { type: DataTypes.STRING },
  file_url: { type: DataTypes.STRING },
  category: { type: DataTypes.STRING(100) }
}, {
  timestamps: true,
  tableName: 'products'
});

module.exports = Product;
