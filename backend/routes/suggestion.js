const express = require('express');

const router = express.Router();

// @desc    Get eco-friendly suggestions
// @route   GET /api/suggestions
// @access  Public
router.get('/', async (req, res) => {
  try {
    const suggestions = {
      transport: [
        {
          title: 'Use Public Transportation',
          description: 'Take buses, trains, or subways instead of driving alone',
          impact: 'Reduces CO2 by 2.5 kg per 10 km',
          icon: '🚌'
        },
        {
          title: 'Walk or Bike',
          description: 'For short distances, walking or cycling is the most eco-friendly option',
          impact: 'Zero emissions and great for health',
          icon: '🚶'
        },
        {
          title: 'Carpool',
          description: 'Share rides with colleagues or friends',
          impact: 'Reduces emissions by 50% per person',
          icon: '👥'
        }
      ],
      electricity: [
        {
          title: 'Switch to LED Bulbs',
          description: 'LED bulbs use 75% less energy than incandescent bulbs',
          impact: 'Saves 0.3 kg CO2 per bulb per year',
          icon: '💡'
        },
        {
          title: 'Unplug Electronics',
          description: 'Unplug chargers and devices when not in use',
          impact: 'Reduces phantom energy consumption',
          icon: '🔌'
        },
        {
          title: 'Use Renewable Energy',
          description: 'Consider solar panels or green energy providers',
          impact: 'Significantly reduces carbon footprint',
          icon: '☀️'
        }
      ],
      food: [
        {
          title: 'Eat Less Meat',
          description: 'Reduce meat consumption, especially beef and lamb',
          impact: 'Saves 2.5 kg CO2 per meal',
          icon: '🥗'
        },
        {
          title: 'Buy Local Produce',
          description: 'Choose locally grown fruits and vegetables',
          impact: 'Reduces transportation emissions',
          icon: '🌽'
        },
        {
          title: 'Reduce Food Waste',
          description: 'Plan meals and use leftovers effectively',
          impact: 'Prevents methane emissions from landfills',
          icon: '♻️'
        }
      ]
    };

    res.json(suggestions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;
