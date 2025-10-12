const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

// Ruta de prueba de la API
app.get('/api', (req, res) => {
  res.json({ 
    message: '🚀 SMART Pump API funcionando!',
    endpoints: {
      login: 'POST /api/auth/login',
      profile: 'GET /api/users/profile',
      balance: 'GET /api/users/balance', 
      update: 'PUT /api/users/profile'
    },
    usersDemo: {
      email1: 'usuario@smartpump.com',
      email2: 'maria@smartpump.com', 
      password: 'password'
    }
  });
});

// Ruta por defecto - solo info de la API
app.get('/', (req, res) => {
  res.json({ 
    message: 'SMART Pump Backend API',
    visit: '/api para ver endpoints disponibles'
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Backend API corriendo en: http://localhost:${PORT}`);
  console.log(`📊 Endpoints disponibles en: http://localhost:${PORT}/api`);
});