const Meeting = require('../models/meeting.model.js');

const saveMeeting = async (req, res) => {
  try {
    const { agenda, durationMinutes, totalCostInINR, attendeeCount, recommendationStatus } = req.body;

    // Securely tie user id parameter derived directly from our custom route authentication guard layer
    const newMeeting = await Meeting.create({
      user: req.user.id, 
      agenda,
      durationMinutes,
      totalCostInINR,
      attendeeCount,
      recommendationStatus
    });

    res.status(201).json({ success: true, data: newMeeting });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error saving meeting instance data', error: error.message });
  }
};

const getMeetingHistory = async (req, res) => {
  try {
    // Isolate lookup query tracking to specifically target the authenticated user's records
    const history = await Meeting.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: history });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error indexing logs', error: error.message });
  }
};

module.exports = { saveMeeting, getMeetingHistory };