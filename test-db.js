const { Sequelize } = require('sequelize');

// Test database connection
const sequelize = new Sequelize('cf', 'root', 'root', {
  host: 'localhost',
  dialect: 'mysql',
  logging: false,
});

const testConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log('Connection has been established successfully.');
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
};

testConnection();