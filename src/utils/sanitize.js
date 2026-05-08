function normalizeText(value, maxLength = 1000) {
  if (typeof value !== 'string') return '';

  const cleaned = value
    .replace(/[<>]/g, '')
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .trim();

  return cleaned.slice(0, maxLength);
}

function escapeTelegram(value) {
  return value.replace(/[_*\[\]()~`>#+\-=|{}.!\\]/g, '\\$&');
}

module.exports = {
  normalizeText,
  escapeTelegram
};
