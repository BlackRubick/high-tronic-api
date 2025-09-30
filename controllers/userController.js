const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/user');
const { SECRET } = require('../middleware/auth');

exports.register = async (req, res) => {
  try {
    const { name, email, password, type } = req.body;
    if (!name || !email || !password || !type) {
      return res.status(400).json({ error: 'Todos los campos son requeridos' });
    }
    const existingUser = await User.findByEmail(email);
    if (existingUser) {
      return res.status(409).json({ error: 'El correo ya existe' });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const id = await User.create({ name, email, password: hashedPassword, type });
    res.json({ success: true, id });
  } catch (err) {
    res.status(500).json({ error: 'Error en el registro', details: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findByEmail(email);
    if (!user) return res.status(401).json({ error: 'Credenciales incorrectas' });
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json({ error: 'Credenciales incorrectas' });
    const { password: _, ...userData } = user;
    const token = jwt.sign(userData, SECRET, { expiresIn: '8h' });
    res.json({ user: userData, token });
  } catch (err) {
    res.status(500).json({ error: 'Error en login', details: err.message });
  }
};

exports.listUsers = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;
    const users = await User.getAll({ limit: Number(limit), offset: Number(offset) });
    res.json({ users });
  } catch (err) {
    res.status(500).json({ error: 'Error al listar usuarios', details: err.message });
  }
};

exports.editUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, password, type } = req.body;
    let hashedPassword = undefined;
    if (password) {
      hashedPassword = await bcrypt.hash(password, 10);
    }
    const affected = await User.update(id, { name, email, password: hashedPassword, type });
    if (!affected) return res.status(404).json({ error: 'Usuario no encontrado' });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Error al editar usuario', details: err.message });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const affected = await User.delete(id);
    if (!affected) return res.status(404).json({ error: 'Usuario no encontrado' });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Error al eliminar usuario', details: err.message });
  }
};
