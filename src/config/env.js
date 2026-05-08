const dotenv = require('dotenv');

function loadEnv() {
  dotenv.config();
  console.log('[env] dotenv loaded');

  const required = ['BOT_TOKEN', 'CHAT_ID'];
  const missing = required.filter((key) => !process.env[key]);
  if (missing.length > 0) {
    throw new Error(`Missing required env vars: ${missing.join(', ')}`);
  }

  const parsedPort = Number(process.env.PORT || 3000);
  if (!Number.isInteger(parsedPort) || parsedPort <= 0) {
    throw new Error('PORT must be a valid positive integer');
  }

  const corsOriginRaw = (process.env.CORS_ORIGIN || '').trim();
  const corsOrigins = corsOriginRaw
    ? corsOriginRaw.split(',').map((origin) => origin.trim()).filter(Boolean)
    : ['https://МОЙ-ДОМЕН'];

  const config = {
    nodeEnv: process.env.NODE_ENV || 'production',
    port: parsedPort,
    corsOrigins,
    botToken: process.env.BOT_TOKEN,
    chatId: process.env.CHAT_ID,
    resendApiKey: process.env.RESEND_API_KEY,
    emailTo: process.env.EMAIL_TO,
    emailFrom: process.env.EMAIL_FROM || 'onboarding@resend.dev',
    crmWebhookUrl: process.env.CRM_WEBHOOK_URL || '',
    crmEnabled: process.env.CRM_ENABLED === 'true'
  };

  console.log('[env] required env vars are present');
  return config;
}

module.exports = loadEnv;
