const express = require('express');
const router = express.Router();
const { getRepository, getRepoLanguages, getRepoCommits } = require('../controllers/githubController');
const { protect } = require('../middleware/authMiddleware');

router.get('/repository', protect, getRepository);
router.get('/repository/languages', protect, getRepoLanguages);
router.get('/repository/commits', protect, getRepoCommits);

module.exports = router;
