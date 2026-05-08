const config = require('./config');
const app = require('./app');
const logger = require('./utils/logger');

const port = config.port;

const server = app.listen(port, () => {
  logger.info('server.start', { port, nodeEnv: config.nodeEnv });
});

server.on('error', (error) => {
  logger.error('server.startup_error', { error: error.message });
  process.exit(1);
});

const shutdown = (signal) => {
  logger.info('server.shutdown.start', { signal });
  server.close(() => {
    logger.info('server.shutdown.done');
    process.exit(0);
  });
};

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('unhandledRejection', (reason) => {
  logger.error('process.unhandled_rejection', { reason: String(reason) });
});
process.on('uncaughtException', (error) => {
  logger.error('process.uncaught_exception', { error: error.message });
  process.exit(1);
});
