const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const config = require('./config');
const buildCorsOptions = require('./config/cors');
const requestLogger = require('./middleware/requestLogger');
const { errorHandler, notFoundHandler } = require('./middleware/errorHandler');
const formRoutes = require('./routes/formRoutes');

const app = express();

app.set('trust proxy', 1);
const corsOptions = buildCorsOptions(config);

app.use(helmet());
app.use(requestLogger);
app.use(cors(corsOptions));
app.options('*', cors(corsOptions));
app.use(express.json({ limit: '20kb' }));

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    ok: false,
    error: 'Too many requests, please try again later.'
  }
});

app.use('/send-form', limiter);
app.use('/', formRoutes);
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
