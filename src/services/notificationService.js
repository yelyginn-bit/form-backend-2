const config = require('../config');
const logger = require('../utils/logger');
const { sendToTelegram } = require('./telegramService');
const { sendToCrm } = require('./crmService');

async function deliverLead({ requestId, payload }) {
  logger.info('lead.delivery.start', { requestId });

  try {
    await Promise.all([
      sendToTelegram({ requestId, payload, config }),
      sendToCrm({ requestId, payload, config })
    ]);
  } catch (error) {
    logger.error('lead.delivery.failed', {
      requestId,
      error: error.message
    });
    throw error;
  }

  logger.info('lead.delivery.success', { requestId });
}

module.exports = {
  deliverLead
};
