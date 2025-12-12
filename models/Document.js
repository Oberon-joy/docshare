// Document Model
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User');

const Document = sequelize.define('Document', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  title: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  category: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  subject: {
    type: DataTypes.STRING(100),
    allowNull: true,
  },
  tags: {
    type: DataTypes.JSON,
    defaultValue: [],
  },
  fileUrl: {
    type: DataTypes.STRING(500),
    allowNull: false,
  },
  fileName: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  fileType: {
    type: DataTypes.STRING(50),
    allowNull: false,
  },
  fileSize: {
    type: DataTypes.BIGINT,
    defaultValue: 0,
  },
  thumbnail: {
    type: DataTypes.STRING(500),
    defaultValue: 'https://via.placeholder.com/300x400/3B82F6/FFFFFF?text=Document',
  },
  likes: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  downloads: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  views: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  userId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id',
    },
  },
  createdAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  updatedAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
}, {
  timestamps: true,
  tableName: 'documents',
});

// Associate with User
Document.belongsTo(User, { foreignKey: 'userId', as: 'author' });
User.hasMany(Document, { foreignKey: 'userId', as: 'documents' });

module.exports = Document;
