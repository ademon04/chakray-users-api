const express = require('express');
const jwt = require('jsonwebtoken');
const db = require('../db/database');

const router = express.Router();
const JWT_SECRET = 'smart-pump-secret-key';

// POST /api/auth/login
router.post('/login', (req, res) => {
  const { email, password } = req.body;

  const user = db.get('users').find({ email, password }).value();
  
  if (!user) {
    return res.status(401).json({ 
      success: false, 
      error: 'Credenciales incorrectas' 
    });
  }

  const token = jwt.sign(
    { userId: user.id, email: user.email }, 
    JWT_SECRET, 
    { expiresIn: '24h' }
  );

  res.json({
    success: true,
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      balance: user.balance,
      currency: user.currency
    }
  });
});

module.exports = router;