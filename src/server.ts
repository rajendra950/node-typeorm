import app from './app';
import config from './environment';
import { logConsole } from './utils/logger';
import { connectPostgres } from './infra/db';
import redisLib from './libraries/redis.lib';

const PORT = config.PORT || 3000;
const HOST = config.HOST || '0.0.0.0';

/**
 * Start the server
 */
const startServer = async () => {
  try {
    logConsole.info(`Starting server in ${config.NODE_ENV} mode...`);

    // Connect to PostgreSQL
    logConsole.info('Connecting to PostgreSQL...');
    await connectPostgres();
    logConsole.info('PostgreSQL connected successfully');

    // Connect to Redis (optional - will continue if it fails)
    try {
      logConsole.info('Connecting to Redis...');
      await redisLib.connect();
      logConsole.info('Redis connected successfully');
    } catch (error) {
      logConsole.warn('Redis connection failed, continuing without Redis', error);
    }

    // Start Express server
    app.listen(PORT, () => {
      logConsole.info('='.repeat(50));
      logConsole.info(`🚀 Server is running`);
      logConsole.info(`📍 Environment: ${config.NODE_ENV}`);
      logConsole.info(`🌐 URL: http://${HOST}:${PORT}`);
      logConsole.info(`📚 API Docs: http://${HOST}:${PORT}/api-docs`);
      logConsole.info('='.repeat(50));
    });
  } catch (error) {
    logConsole.error('Failed to start server', error);
    process.exit(1);
  }
};

/**
 * Graceful shutdown
 */
const gracefulShutdown = async (signal: string) => {
  logConsole.info(`${signal} received, shutting down gracefully...`);

  try {
    // Close Redis connection
    await redisLib.disconnect();
    logConsole.info('Redis disconnected');

    // Close database connections
    const { disconnectDatabases } = await import('./infra/db');
    await disconnectDatabases();
    logConsole.info('Databases disconnected');

    logConsole.info('Server shutdown complete');
    process.exit(0);
  } catch (error) {
    logConsole.error('Error during shutdown', error);
    process.exit(1);
  }
};

// Handle process termination
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  logConsole.error('Uncaught Exception', error);
  gracefulShutdown('uncaughtException');
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
  logConsole.error('Unhandled Rejection at:', { promise, reason });
  gracefulShutdown('unhandledRejection');
});

// Start the server
startServer();

