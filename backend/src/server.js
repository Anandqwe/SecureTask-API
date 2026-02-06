/**
 * src/server.js
 * Application entry point — starts the Express server and connects to services.
 */

const app = require('./app');
const config = require('./config');
const logger = require('./utils/logger');
const prisma = require('./config/database');
const { connectRedis } = require('./config/redis');

const startServer = async () => {
  try {
    // 1. Test database connection
    await prisma.$connect();
    logger.info('✅ PostgreSQL connected via Prisma');

    // 2. Connect Redis (optional — non-blocking)
    await connectRedis();

    // 3. Start HTTP server
    const server = app.listen(config.port, () => {
      logger.info(`🚀 SecureTask API running on http://localhost:${config.port}`);
      logger.info(`📄 Swagger docs at http://localhost:${config.port}/api-docs`);
      logger.info(`🌍 Environment: ${config.nodeEnv}`);
    });

    // ── Graceful shutdown ──────────────────────
    const gracefulShutdown = async (signal) => {
      logger.info(`\n${signal} received. Shutting down gracefully…`);
      server.close(async () => {
        await prisma.$disconnect();
        logger.info('💤 Database disconnected. Server closed.');
        process.exit(0);
      });
    };

    process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
    process.on('SIGINT', () => gracefulShutdown('SIGINT'));

    // Handle unhandled promise rejections
    process.on('unhandledRejection', (err) => {
      logger.error('UNHANDLED REJECTION:', err);
      server.close(() => process.exit(1));
    });
  } catch (error) {
    logger.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
