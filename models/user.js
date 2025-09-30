const pool = require('../db');

const User = {
  async findByEmail(email) {
    const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0];
  },
  async findById(id) {
    const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [id]);
    return rows[0];
  },
  async create({ name, email, password, type }) {
    const [result] = await pool.query('INSERT INTO users (name, email, password, type) VALUES (?, ?, ?, ?)', [name, email, password, type]);
    return result.insertId;
  },
  async getAll({ limit = 10, offset = 0 } = {}) {
    const [rows] = await pool.query('SELECT id, name, email, type FROM users LIMIT ? OFFSET ?', [limit, offset]);
    return rows;
  },
  async update(id, { name, email, password, type }) {
    let query = 'UPDATE users SET name = ?, email = ?, type = ?';
    let params = [name, email, type];
    if (password) {
      query += ', password = ?';
      params.push(password);
    }
    query += ' WHERE id = ?';
    params.push(id);
    const [result] = await pool.query(query, params);
    return result.affectedRows;
  },
  async delete(id) {
    const [result] = await pool.query('DELETE FROM users WHERE id = ?', [id]);
    return result.affectedRows;
  }
};

module.exports = User;
