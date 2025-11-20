const mysql = require('mysql2/promise');

// Use environment variables so credentials aren't hard-coded in the repo.
const {
  DB_HOST = 'localhost',
  DB_USER = 'root',
  DB_PASSWORD = 'cesar',
  DB_NAME = 'facturacion',
  DB_CONNECTION_LIMIT = '10'
} = process.env;

const pool = mysql.createPool({
  host: DB_HOST,
  user: DB_USER,
  password: DB_PASSWORD,
  database: DB_NAME,
  waitForConnections: true,
  connectionLimit: Number(DB_CONNECTION_LIMIT) || 10,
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
