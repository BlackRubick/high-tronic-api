const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { authenticateToken, isAdmin } = require('../middleware/auth');

router.post('/register', userController.register);
router.post('/login', userController.login);
router.get('/users', authenticateToken, isAdmin, userController.listUsers);
router.put('/users/:id', authenticateToken, isAdmin, userController.editUser);
router.delete('/users/:id', authenticateToken, isAdmin, userController.deleteUser);

module.exports = router;
