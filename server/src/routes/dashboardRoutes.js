const express = require('express');
const router = express.Router();
const { getSummary } = require('../controllers/dashboardController');
const { requireAuth } = require('../middleware/authMiddleware');

router.get('/summary', requireAuth, getSummary);

module.exports = router;
