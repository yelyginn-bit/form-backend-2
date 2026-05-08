function buildCorsOptions(config) {
  const allowedOrigins = config.corsOrigins;

  return {
    origin(origin, callback) {
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin)) return callback(null, true);
      return callback(new Error('CORS origin not allowed'));
    },
    methods: ['POST', 'OPTIONS', 'GET'],
    allowedHeaders: ['Content-Type'],
    optionsSuccessStatus: 204
  };
}

module.exports = buildCorsOptions;
