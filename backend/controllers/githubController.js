const axios = require('axios');
const SearchHistory = require('../models/SearchHistory');

// @desc    Get repository details from GitHub
// @route   GET /api/github/repository?query=owner/repo
// @access  Private
const getRepository = async (req, res) => {
  const { query } = req.query;

  if (!query) {
    return res.status(400).json({ message: 'Please provide a repository query (e.g., facebook/react)' });
  }

  try {
    const config = {
      headers: {
        Accept: 'application/vnd.github.v3+json',
      },
    };

    if (process.env.GITHUB_API_KEY) {
      config.headers.Authorization = `token ${process.env.GITHUB_API_KEY}`;
    }

    const response = await axios.get(`https://api.github.com/repos/${query}`, config);

    // Save to search history
    if (req.user && req.user.id) {
      await SearchHistory.create({ user: req.user.id, query });
      
      // Prune history to keep only last 5
      const histories = await SearchHistory.find({ user: req.user.id }).sort({ createdAt: -1 });
      if (histories.length > 5) {
        const toDelete = histories.slice(5).map(h => h._id);
        await SearchHistory.deleteMany({ _id: { $in: toDelete } });
      }
    }

    const repoData = {
      id: response.data.id,
      name: response.data.name,
      fullName: response.data.full_name,
      description: response.data.description,
      owner: response.data.owner.login,
      ownerAvatar: response.data.owner.avatar_url,
      stars: response.data.stargazers_count,
      forks: response.data.forks_count,
      openIssues: response.data.open_issues_count,
      language: response.data.language,
      lastUpdated: response.data.updated_at,
      url: response.data.html_url,
    };

    res.json(repoData);
  } catch (error) {
    if (error.response && error.response.status === 404) {
      return res.status(404).json({ message: 'Repository not found' });
    }
    console.error(error.message);
    res.status(500).json({ message: 'Error fetching data from GitHub' });
  }
};

// @desc    Get repository languages
// @route   GET /api/github/repository/languages?query=owner/repo
// @access  Private
const getRepoLanguages = async (req, res) => {
  const { query } = req.query;
  if (!query) return res.status(400).json({ message: 'Provide query' });

  try {
    const config = { headers: { Accept: 'application/vnd.github.v3+json' } };
    if (process.env.GITHUB_API_KEY) config.headers.Authorization = `token ${process.env.GITHUB_API_KEY}`;

    const response = await axios.get(`https://api.github.com/repos/${query}/languages`, config);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching languages' });
  }
};

// @desc    Get repository commits
// @route   GET /api/github/repository/commits?query=owner/repo
// @access  Private
const getRepoCommits = async (req, res) => {
  const { query } = req.query;
  if (!query) return res.status(400).json({ message: 'Provide query' });

  try {
    const config = { headers: { Accept: 'application/vnd.github.v3+json' } };
    if (process.env.GITHUB_API_KEY) config.headers.Authorization = `token ${process.env.GITHUB_API_KEY}`;

    // Get last 15 commits for the chart
    const response = await axios.get(`https://api.github.com/repos/${query}/commits?per_page=15`, config);
    
    // Map to simple format
    const commits = response.data.map(commit => ({
      sha: commit.sha,
      message: commit.commit.message,
      date: commit.commit.author.date,
      author: commit.commit.author.name
    }));

    res.json(commits);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching commits' });
  }
};

module.exports = { getRepository, getRepoLanguages, getRepoCommits };
