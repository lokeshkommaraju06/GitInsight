const SearchHistory = require('../models/SearchHistory');

// @desc    Get recent searches
// @route   GET /api/history
// @access  Private
const getHistory = async (req, res) => {
  try {
    const history = await SearchHistory.find({ user: req.user.id })
      .sort({ createdAt: -1 })
      .limit(5);
    res.json(history);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getHistory };
