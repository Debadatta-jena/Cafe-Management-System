const mysql = require('mysql2');

// Create connection without password
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: ''
});

connection.connect((err) => {
  if (err) {
    console.error('Error connecting to MySQL without password:', err);
    return;
  }
  console.log('Connected to MySQL successfully without password!');
  connection.end();
});