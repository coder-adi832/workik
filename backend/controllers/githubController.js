// backend/controllers/githubController.js

const axios = require('axios');

exports.getUserRepos = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'Not authenticated' });
    }
    const accessToken = req.user.accessToken;
    if (!accessToken) {
      return res.status(401).json({ error: 'No access token found' });
    }
    const githubRes = await axios.get('https://api.github.com/user/repos', {
      headers: {
        Authorization: `token ${accessToken}`,
        Accept: 'application/vnd.github.v3+json',
      },
    });
    res.json(githubRes.data);
  } catch (err) {
    console.error('Error fetching repos:', err.message);
    res.status(500).json({ error: 'Failed to fetch repositories' });
  }
};
