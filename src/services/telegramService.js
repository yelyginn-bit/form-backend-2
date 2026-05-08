const { escapeTelegram } = require('../utils/sanitize');
const logger = require('../utils/logger');

async function sendToTelegram({ requestId, payload, config }) {
  const { name, contact, message } = payload;
  const token = config.botToken;
  const chatId = config.chatId;
  logger.info('telegram.send.start', {
    requestId,
    hasToken: Boolean(token),
    hasChatId: Boolean(chatId)
  });

  const text = [
    '🎬 Новая заявка с сайта',
    '',
    '👤 Имя:',
    name,
    '',
    '📞 Контакт:',
    contact,
    '',
    '📝 Задача:',
    message
  ]
    .map((line) => escapeTelegram(line))
    .join('\n');

  const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: 'MarkdownV2'
    })
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Telegram API error: ${response.status} ${body}`);
  }

  logger.info('telegram.send.success', { requestId });
}

module.exports = {
  sendToTelegram
};
