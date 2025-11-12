const express = require('express');
const Activity = require('../models/Activity');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// @desc    Create new activity
// @route   POST /api/activities
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const { type, amount } = req.body;

    // Calculate carbon value based on type
    let carbonValue = 0;
    switch (type) {
      case 'transport':
        carbonValue = amount * 0.21; // kg CO2 per km
        break;
      case 'electricity':
        carbonValue = amount * 0.5; // kg CO2 per kWh
        break;
      case 'food':
        carbonValue = amount * 2.5; // kg CO2 per meal
        break;
      default:
        return res.status(400).json({ msg: 'Invalid activity type' });
    }

    const activity = await Activity.create({
      user: req.user.id,
      type,
      amount,
      carbonValue,
    });

    res.status(201).json({
      id: activity._id,
      type: activity.type,
      amount: activity.amount,
      carbonValue: activity.carbonValue,
      date: activity.date,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: 'Server error' });
  }
});

// @desc    Get user activities
// @route   GET /api/activities
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const activities = await Activity.find({ user: req.user.id })
      .sort({ date: -1 })
      .limit(10);

    res.json(activities);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: 'Server error' });
  }
});

// @desc    Get activity summary
// @route   GET /api/activities/summary
// @access  Private
router.get('/summary', protect, async (req, res) => {
  try {
    const activities = await Activity.find({ user: req.user.id });

    const summary = {
      total: 0,
      transport: 0,
      electricity: 0,
      food: 0,
      recentActivities: [],
    };

    activities.forEach(activity => {
      summary.total += activity.carbonValue;
      summary[activity.type] += activity.carbonValue;
    });

    // Get recent activities
    summary.recentActivities = await Activity.find({ user: req.user.id })
      .sort({ date: -1 })
      .limit(5);

    res.json(summary);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;
