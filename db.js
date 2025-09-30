const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'cesar', 
  database: 'facturacion',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

(async () => {
  try {
    const createTableSQL = `CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(100) NOT NULL UNIQUE,
      password VARCHAR(255) NOT NULL,
      type ENUM('admin', 'vendedor') NOT NULL
    )`;
    const connection = await pool.getConnection();
    await connection.query(createTableSQL);
    connection.release();
    console.log('Tabla users verificada/creada');
  } catch (err) {
    console.error('Error creando/verificando tabla users:', err.message);
  }
})();

module.exports = pool;
