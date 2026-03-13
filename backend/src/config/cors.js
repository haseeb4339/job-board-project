// ============================================
// src/config/cors.js
// ============================================
import env from './env.js';

const corsOptions = {
  origin: env.isProd
    ? [env.clientUrl]
    : [env.clientUrl, 'http://localhost:5173', 'http://localhost:3000'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  maxAge: 86400,
};

export default corsOptions;