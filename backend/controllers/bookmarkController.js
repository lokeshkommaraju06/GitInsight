const Bookmark = require('../models/Bookmark');

// @desc    Save a repository to bookmarks
// @route   POST /api/bookmarks
// @access  Private
const addBookmark = async (req, res) => {
  try {
    const { repoId, name, description, stars, url } = req.body;
    
    const existing = await Bookmark.findOne({ user: req.user.id, repoId });
    if (existing) {
      return res.status(400).json({ message: 'Repository already bookmarked' });
    }

    const bookmark = await Bookmark.create({
      user: req.user.id,
      repoId, name, description, stars, url
    });
    res.status(201).json(bookmark);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get all user bookmarks
// @route   GET /api/bookmarks
// @access  Private
const getBookmarks = async (req, res) => {
  try {
    const bookmarks = await Bookmark.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(bookmarks);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Delete a bookmark
// @route   DELETE /api/bookmarks/:id
// @access  Private
const deleteBookmark = async (req, res) => {
  try {
    const bookmark = await Bookmark.findById(req.params.id);
    if (!bookmark) {
      return res.status(404).json({ message: 'Bookmark not found' });
    }
    
    if (bookmark.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized' });
    }
    
    await bookmark.deleteOne();
    res.json({ id: req.params.id });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { addBookmark, getBookmarks, deleteBookmark };
