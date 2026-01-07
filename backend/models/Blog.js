const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Blog = sequelize.define('Blog', {
  id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
  title: { type: DataTypes.STRING(250), allowNull: false },
  slug: { type: DataTypes.STRING(255), allowNull: false, unique: true },
  content: { type: DataTypes.TEXT, allowNull: false },
  thumbnail: { type: DataTypes.STRING },
  author: { type: DataTypes.STRING(100) }
}, {
  timestamps: true,
  tableName: 'blogs'
});

module.exports = Blog;
