const { normalizeText } = require('../utils/sanitize');
const logger = require('../utils/logger');

function validateForm(req, res, next) {
  const name = normalizeText(req.body?.name, 120);
  const contact = normalizeText(req.body?.contact, 200);
  const message = normalizeText(req.body?.message, 2000);
  const requestId = req.requestId || 'no-request-id';

  if (!name || !contact || !message) {
    logger.warn('form.validation.failed', { requestId, reason: 'missing_fields' });
    return res.status(400).json({
      ok: false,
      error: 'All fields are required: name, contact, message'
    });
  }

  if (name.length < 2 || contact.length < 3 || message.length < 5) {
    logger.warn('form.validation.failed', { requestId, reason: 'too_short' });
    return res.status(400).json({
      ok: false,
      error: 'Please provide more detailed form data'
    });
  }

  logger.info('form.validation.passed', { requestId });
  req.formData = { name, contact, message };
  return next();
}

module.exports = validateForm;
