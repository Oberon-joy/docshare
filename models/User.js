// User Model
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const bcryptjs = require('bcryptjs');

const User = sequelize.define('User', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING(255),
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true,
    },
  },
  password: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  role: {
    type: DataTypes.ENUM('user', 'admin'),
    defaultValue: 'user',
  },
  avatar: {
    type: DataTypes.STRING(500),
    defaultValue: 'https://via.placeholder.com/100/3B82F6/FFFFFF?text=Avatar',
  },
  points: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  tier: {
    type: DataTypes.ENUM('Bronze', 'Silver', 'Gold', 'Diamond'),
    defaultValue: 'Bronze',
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
  tableName: 'users',
});

// Hash password before saving
User.beforeCreate(async (user) => {
  user.password = await bcryptjs.hash(user.password, 10);
});

User.beforeUpdate(async (user) => {
  if (user.changed('password')) {
    user.password = await bcryptjs.hash(user.password, 10);
  }
});

// Method to compare password
User.prototype.comparePassword = async function(password) {
  return await bcryptjs.compare(password, this.password);
};

module.exports = User;
