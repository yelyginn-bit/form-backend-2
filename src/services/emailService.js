const { Resend } = require('resend');
const logger = require('../utils/logger');

let resendClient;

function getResendClient(apiKey) {
  if (!resendClient) {
    resendClient = new Resend(apiKey);
  }
  return resendClient;
}

async function sendEmail({ requestId, payload, config }) {
  const { name, contact, message } = payload;
  const emailTo = config.emailTo;
  const emailFrom = config.emailFrom;
  logger.info('email.send.start', {
    requestId,
    to: emailTo,
    from: emailFrom
  });

  const html = `
    <h2>Новая заявка с сайта</h2>
    <p><strong>Имя:</strong> ${name}</p>
    <p><strong>Контакт:</strong> ${contact}</p>
    <p><strong>Задача:</strong><br/>${message.replace(/\n/g, '<br/>')}</p>
  `;

  const resend = getResendClient(config.resendApiKey);
  const { error } = await resend.emails.send({
    from: emailFrom,
    to: [emailTo],
    subject: 'Новая заявка с сайта',
    html
  });

  if (error) {
    throw new Error(`Resend error: ${error.message}`);
  }

  logger.info('email.send.success', { requestId });
}

module.exports = {
  sendEmail
};
