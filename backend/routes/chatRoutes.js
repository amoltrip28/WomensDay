const express = require('express');
const router = express.Router();
const { chat, askLegend, getChatHistory } = require('../controllers/chatController');

router.post('/', chat);
router.post('/ask-legend', askLegend);
router.get('/history/:sessionId', getChatHistory);

module.exports = router;
