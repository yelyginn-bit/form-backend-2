const notificationService = require('../services/notificationService');
const config = require('../config');
const logger = require('../utils/logger');

async function sendFormController(req, res) {
  const { name, contact, message } = req.formData;
  logger.info('form.request.body', {
    requestId: req.requestId,
    body: { name, contact, message }
  });

  await notificationService.deliverLead({
    requestId: req.requestId,
    payload: { name, contact, message }
  });

  return res.status(200).json({
    ok: true,
    message: 'Form sent successfully'
  });
}

function rootHealthController(_req, res) {
  return res.status(200).json({ ok: true });
}

function healthController(_req, res) {
  return res.status(200).json({ ok: true, service: 'form-backend' });
}

function debugController(_req, res) {
  return res.status(200).json({
    telegramConfigured: Boolean(config.botToken && config.chatId),
    botTokenExists: Boolean(config.botToken),
    chatIdExists: Boolean(config.chatId),
    envLoaded: true
  });
}

module.exports = {
  sendFormController,
  rootHealthController,
  healthController,
  debugController
};
