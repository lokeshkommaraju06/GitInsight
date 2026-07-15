const mongoose = require('mongoose');

const bookmarkSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User'
  },
  repoId: {
    type: Number, // GitHub repo ID
    required: true
  },
  name: {
    type: String, // e.g., 'facebook/react'
    required: true
  },
  description: {
    type: String
  },
  stars: {
    type: Number
  },
  url: {
    type: String
  }
}, { timestamps: true });

module.exports = mongoose.model('Bookmark', bookmarkSchema);
