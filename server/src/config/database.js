const path = require('path');
const { Sequelize } = require('sequelize');

// The database path is read from the environment so it is never hard-coded
// and can be changed per-deployment without touching source code.
const storagePath =
  process.env.DATABASE_PATH ||
  path.join(__dirname, '..', 'database', 'bakery.sqlite');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: storagePath,
  logging: false, // set to console.log while debugging SQL if needed
});

module.exports = sequelize;
