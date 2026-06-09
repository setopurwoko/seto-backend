'use strict';

// 1. Load env (WAJIB paling atas)
require('dotenv').config();

// 2. Import library
const express = require('express');
const cors = require('cors');

// 3. Import routes
const authRoutes = require('./routes/authRoutes');
const projectRoutes = require('./routes/projectRoutes');
const skillRoutes = require('./routes/skillRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// ── MIDDLEWARE ─────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── ROUTES ─────────────────────────────
app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/skills', skillRoutes);

// Health check (Cek status server)
app.get('/', (req, res) => {
  res.json({
    status: 'OK',
    message: '🚀 Backend RPL berjalan!',
    endpoints: {
      auth: '/api/auth',
      projects: '/api/projects',
      skills: '/api/skills'
    }
  });
});

// 404 handler (Jika rute salah)
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Endpoint ${req.method} ${req.originalUrl} tidak ditemukan`
  });
});

// Error handler (Penangkap error internal)
app.use((err, req, res, next) => {
  console.error('🔥 Error:', err.stack);
  res.status(500).json({
    success: false,
    message: 'Terjadi kesalahan pada server'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server berjalan di http://localhost:${PORT}`);
});