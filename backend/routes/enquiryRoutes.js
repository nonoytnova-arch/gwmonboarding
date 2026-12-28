const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { createTransportEnquiry, createStorageEnquiry } = require('../controllers/enquiryController');
const { handleValidationErrors } = require('../middleware/validate');
const { publicFormLimiter } = require('../middleware/rateLimiter');

router.post(
  '/transport',
  publicFormLimiter,
  [
    body('name').trim().notEmpty(),
    body('mobile').trim().notEmpty(),
    body('pickupCity').trim().notEmpty(),
    body('deliveryCity').trim().notEmpty(),
    body('cargoType').isIn(['dry', 'reefer'])
  ],
  handleValidationErrors,
  createTransportEnquiry
);

router.post(
  '/storage',
  publicFormLimiter,
  [
    body('name').trim().notEmpty(),
    body('mobile').trim().notEmpty(),
    body('city').trim().notEmpty(),
    body('storageType').isIn(['frozen', 'chilled', 'ambient'])
  ],
  handleValidationErrors,
  createStorageEnquiry
);

module.exports = router;
