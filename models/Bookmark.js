// Bookmark Model
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User');
const Document = require('./Document');

const Bookmark = sequelize.define('Bookmark', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  userId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id',
    },
  },
  documentId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'documents',
      key: 'id',
    },
  },
  createdAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
}, {
  timestamps: true,
  tableName: 'bookmarks',
});

// Associations
Bookmark.belongsTo(User, { foreignKey: 'userId', as: 'user' });
Bookmark.belongsTo(Document, { foreignKey: 'documentId', as: 'document' });
User.hasMany(Bookmark, { foreignKey: 'userId', as: 'bookmarks' });
Document.hasMany(Bookmark, { foreignKey: 'documentId', as: 'bookmarkedBy' });

module.exports = Bookmark;
