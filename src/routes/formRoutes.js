const express = require('express');
const validateForm = require('../middleware/validateForm');
const asyncHandler = require('../middleware/asyncHandler');
const {
  sendFormController,
  rootHealthController,
  healthController,
  debugController
} = require('../controllers/formController');

const router = express.Router();

router.get('/', rootHealthController);
router.get('/health', healthController);
router.get('/debug', debugController);
router.post('/send-form', validateForm, asyncHandler(sendFormController));

module.exports = router;
