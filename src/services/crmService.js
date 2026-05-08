const logger = require('../utils/logger');

async function sendToCrm({ requestId, payload, config }) {
  if (!config.crmEnabled || !config.crmWebhookUrl) {
    logger.info('crm.skip', { requestId, reason: 'CRM disabled' });
    return;
  }

  const response = await fetch(config.crmWebhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`CRM webhook error: ${response.status} ${body}`);
  }

  logger.info('crm.delivered', { requestId });
}

module.exports = {
  sendToCrm
};
