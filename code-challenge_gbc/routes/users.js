const express = require('express');
const jwt = require('jsonwebtoken');
const db = require('../db/database');

const router = express.Router();
const JWT_SECRET = 'smart-pump-secret-key';

// Middleware de autenticación
const authenticateToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: 'Token requerido' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Token inválido' });
  }
};

// GET /api/users/profile
router.get('/profile', authenticateToken, (req, res) => {
  const user = db.get('users').find({ id: req.userId }).value();
  
  if (!user) {
    return res.status(404).json({ error: 'Usuario no encontrado' });
  }

  res.json({
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    address: user.address,
    balance: user.balance,
    currency: user.currency
  });
});

// GET /api/users/balance
router.get('/balance', authenticateToken, (req, res) => {
  const user = db.get('users').find({ id: req.userId }).value();
  
  if (!user) {
    return res.status(404).json({ error: 'Usuario no encontrado' });
  }

  res.json({
    balance: user.balance,
    currency: user.currency
  });
});

// PUT /api/users/profile
router.put('/profile', authenticateToken, (req, res) => {
  const { name, phone, address } = req.body;
  
  try {
    const user = db.get('users')
      .find({ id: req.userId })
      .assign({ name, phone, address })
      .write();

    res.json({
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        address: user.address,
        balance: user.balance,
        currency: user.currency
      }
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: 'Error al actualizar datos' 
    });
  }
});

module.exports = router;