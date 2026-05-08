const logger = require('../utils/logger');

function notFoundHandler(req, res) {
  res.status(404).json({ ok: false, error: 'Not found' });
}

function errorHandler(err, req, res, _next) {
  if (err?.message === 'CORS origin not allowed') {
    logger.warn('cors.blocked', {
      requestId: req.requestId,
      origin: req.headers.origin,
      path: req.originalUrl
    });
    return res.status(403).json({ ok: false, error: 'CORS origin not allowed' });
  }

  if (err?.type === 'entity.parse.failed' || err instanceof SyntaxError) {
    logger.warn('request.invalid_json', {
      requestId: req.requestId,
      path: req.originalUrl
    });
    return res.status(400).json({ ok: false, error: 'Invalid JSON body' });
  }

  logger.error('request.unhandled_error', {
    requestId: req.requestId,
    path: req.originalUrl,
    method: req.method,
    error: err?.message
  });

  return res.status(500).json({ ok: false, error: 'Internal server error' });
}

module.exports = {
  notFoundHandler,
  errorHandler
};
