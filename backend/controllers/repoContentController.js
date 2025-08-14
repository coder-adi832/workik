// Fetch the raw content of a file in a repo
exports.getFileContent = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'Not authenticated' });
    }
    const accessToken = req.user.accessToken;
    if (!accessToken) {
      return res.status(401).json({ error: 'No access token found' });
    }
    const { name } = req.params;
    const path = req.query.path;
    if (!path) {
      return res.status(400).json({ error: 'File path is required' });
    }
    const username = req.user.username || req.user.login;
    const url = `https://api.github.com/repos/${username}/${name}/contents/${encodeURIComponent(path)}`;
    const githubRes = await axios.get(url, {
      headers: {
        Authorization: `token ${accessToken}`,
        Accept: 'application/vnd.github.v3+json',
      },
    });
    const data = githubRes.data;
    if (data.type === 'file' && data.content) {
      // decode base64 content
      const buff = Buffer.from(data.content, 'base64');
      const content = buff.toString('utf-8');
      return res.json({ content });
    } else {
      return res.status(400).json({ error: 'Not a file or no content' });
    }
  } catch (err) {
    console.error('Error fetching file content:', err.message);
    res.status(500).json({ error: 'Failed to fetch file content' });
  }
};
const axios = require('axios');

exports.getRepoContent = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'Not authenticated' });
    }
    const accessToken = req.user.accessToken;
    if (!accessToken) {
      return res.status(401).json({ error: 'No access token found' });
    }
    const { name } = req.params;
    const path = req.query.path || '';
    const username = req.user.username || req.user.login;
    const url = path
      ? `https://api.github.com/repos/${username}/${name}/contents/${encodeURIComponent(path)}`
      : `https://api.github.com/repos/${username}/${name}/contents`;
    const githubRes = await axios.get(url, {
      headers: {
        Authorization: `token ${accessToken}`,
        Accept: 'application/vnd.github.v3+json',
      },
    });
    res.json(githubRes.data);
  } catch (err) {
    console.error('Error fetching repo content:', err.message);
    res.status(500).json({ error: 'Failed to fetch repo content' });
  }
};
