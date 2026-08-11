const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

// Users exist purely for administrator authentication. There is no
// customer-facing account type in this system.
const User = sequelize.define(
  'User',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    username: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        notEmpty: { msg: 'Username is required' },
        len: { args: [3, 50], msg: 'Username must be between 3 and 50 characters' },
      },
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        notEmpty: { msg: 'Email is required' },
        isEmail: { msg: 'Email must be a valid email address' },
      },
    },
    password: {
      // Stores the bcrypt HASH, never the plain-text password.
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: { msg: 'Password is required' },
      },
    },
  },
  {
    tableName: 'users',
    timestamps: true, // adds createdAt / updatedAt
  }
);

module.exports = User;
