// ============================================
// src/app.js - Express app setup
// ============================================
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import hpp from 'hpp';

import corsOptions from './config/cors.js';
import env from './config/env.js';
import { generalLimiter } from './middleware/rateLimiter.js';
import errorHandler from './middleware/errorHandler.js';
import notFound from './middleware/notFound.js';
import routes from './routes/index.js';

const app = express();

// ---- Security ----
app.use(helmet({
  contentSecurityPolicy: env.isProd ? undefined : false,
  crossOriginResourcePolicy: { policy: 'cross-origin' },
}));
app.use(cors(corsOptions));
app.use(hpp()); // prevent HTTP parameter pollution

// ---- Parsing ----
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());

// ---- Compression ----
app.use(compression());

// ---- Logging ----
if (!env.isProd) {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

// ---- Rate Limiting ----
app.use('/api', generalLimiter);

// ---- Trust proxy (for rate limiting behind reverse proxy) ----
app.set('trust proxy', 1);

// ---- Routes ----
app.use('/api/v1', routes);

// ---- Error Handling ----
app.use(notFound);
app.use(errorHandler);

export default app;

