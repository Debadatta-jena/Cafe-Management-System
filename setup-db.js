const mysql = require('mysql2');

// Create connection without specifying database
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'root'
});

connection.connect((err) => {
  if (err) {
    console.error('Error connecting to MySQL:', err);
    return;
  }
  console.log('Connected to MySQL successfully!');
  
  // Try to create the database if it doesn't exist
  connection.query('CREATE DATABASE IF NOT EXISTS cf', (err, results) => {
    if (err) {
      console.error('Error creating database:', err);
    } else {
      console.log('Database "cf" created or already exists');
    }
    connection.end();
  });
});