const express = require('express');
const { saveMeeting, getMeetingHistory } = require('../controllers/meeting.controller.js');
const { protect } = require('../middleware/auth.middleware.js'); // Protection Guard

const router = express.Router();

// Chain the protection middleware cleanly to both endpoint actions
router.route('/')
  .post(protect, saveMeeting)
  .get(protect, getMeetingHistory);

module.exports = router;