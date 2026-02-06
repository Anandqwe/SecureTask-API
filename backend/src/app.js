/**
 * src/app.js
 * Express application setup — middleware, routes, error handling.
 * Separated from server.js for testability.
 */

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const swaggerUi = require('swagger-ui-express');

const config = require('./config');
const swaggerSpec = require('./config/swagger');
const routes = require('./routes');
const errorHandler = require('./middleware/error.middleware');
const ApiError = require('./utils/ApiError');
const logger = require('./utils/logger');

const app = express();

// ──────────────────────────────────────────────
// Security Middleware
// ──────────────────────────────────────────────

// Set security HTTP headers
app.use(helmet());

// Enable CORS
app.use(
  cors({
    origin: config.corsOrigin,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// Rate limiting — prevent brute force / DDoS
const limiter = rateLimit({
  windowMs: config.rateLimit.windowMs,
  max: config.rateLimit.max,
  message: {
    success: false,
    message: 'Too many requests, please try again later.',
  },
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api/', limiter);

// ──────────────────────────────────────────────
// Body Parsing & Logging
// ──────────────────────────────────────────────

// Parse JSON bodies (limit payload size for security)
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// HTTP request logging
if (config.nodeEnv === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(
    morgan('combined', {
      stream: { write: (message) => logger.info(message.trim()) },
    })
  );
}

// ──────────────────────────────────────────────
// Swagger API Documentation
// ──────────────────────────────────────────────

app.use(
  '/api-docs',
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec, {
    customCss: '.swagger-ui .topbar { display: none }',
    customSiteTitle: 'SecureTask API Docs',
  })
);

// Serve raw swagger JSON
app.get('/api-docs.json', (_req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.send(swaggerSpec);
});

// ──────────────────────────────────────────────
// API Routes (versioned)
// ──────────────────────────────────────────────

app.use('/api/v1', routes);

// ──────────────────────────────────────────────
// 404 Handler — catch unmatched routes
// ──────────────────────────────────────────────

app.all('*', (req, _res, next) => {
  next(new ApiError(404, `Route ${req.originalUrl} not found`));
});

// ──────────────────────────────────────────────
// Central Error Handler
// ──────────────────────────────────────────────

app.use(errorHandler);

module.exports = app;
