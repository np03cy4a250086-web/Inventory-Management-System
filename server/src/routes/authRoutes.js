const express = require('express');
const router = express.Router();
const { adminExists, register, login, getCurrentUser } = require('../controllers/authController');
const { requireAuth } = require('../middleware/authMiddleware');

router.get('/admin-exists', adminExists);
router.post('/register', register);
router.post('/login', login);
router.get('/me', requireAuth, getCurrentUser);

module.exports = router;
