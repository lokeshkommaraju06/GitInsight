const mongoose = require('mongoose');

const searchHistorySchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User'
  },
  query: {
    type: String, // e.g., 'facebook/react'
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model('SearchHistory', searchHistorySchema);
