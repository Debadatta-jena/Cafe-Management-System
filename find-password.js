const mysql = require('mysql2');

// Try common default passwords
const passwords = ['', 'root', 'password', 'admin', 'mysql'];

async function testPasswords() {
  for (const password of passwords) {
    try {
      console.log(`Trying password: '${password}'`);
      
      const connection = mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: password,
        connectTimeout: 5000
      });
      
      await new Promise((resolve, reject) => {
        connection.connect((err) => {
          if (err) {
            reject(err);
          } else {
            console.log(`SUCCESS: Connected with password '${password}'`);
            connection.end();
            resolve();
          }
        });
      });
      
      // If we get here, we found the right password
      return password;
    } catch (err) {
      console.log(`Failed with password '${password}': ${err.code}`);
    }
  }
  
  console.log('Could not connect with any of the common passwords');
  return null;
}

testPasswords();