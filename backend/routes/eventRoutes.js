const express = require('express');
const router = express.Router();
const { getEvents, createEvent, recommendSquad } = require('../controllers/eventController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .get(protect, getEvents)
  .post(protect, createEvent);

router.post('/:eventId/recommend-squad', protect, recommendSquad);

module.exports = router;