const express = require('express');
const Activity = require('../models/Activity');
const User = require('../models/User');

const router = express.Router();

// @desc    Get leaderboard
// @route   GET /api/leaderboard
// @access  Public
router.get('/', async (req, res) => {
  try {
    // Aggregate activities to get total carbon footprint per user
    const leaderboard = await Activity.aggregate([
      {
        $group: {
          _id: '$user',
          totalCarbon: { $sum: '$carbonValue' },
          activityCount: { $sum: 1 }
        }
      },
      {
        $lookup: {
          from: 'users',
          localField: '_id',
          foreignField: '_id',
          as: 'userInfo'
        }
      },
      {
        $unwind: '$userInfo'
      },
      {
        $project: {
          name: '$userInfo.name',
          total: '$totalCarbon',
          activityCount: 1
        }
      },
      {
        $sort: { total: 1 }
      },
      {
        $limit: 10
      }
    ]);

    res.json(leaderboard);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;
