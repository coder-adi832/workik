const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();
const OpenAI = require('openai');
// --- OPENAI SETUP ---
const openaiApiKey = process.env.OPENAI_API_KEY || '';
let openai = null;
if (openaiApiKey) {
  openai = new OpenAI({ apiKey: openaiApiKey });
}
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// --- ROUTES ---

// 1. GitHub OAuth
const CLIENT_ID = process.env.GITHUB_CLIENT_ID || 'YOUR_CLIENT_ID';
const CLIENT_SECRET = process.env.GITHUB_CLIENT_SECRET || 'YOUR_CLIENT_SECRET';
const CALLBACK_URL = process.env.GITHUB_CALLBACK_URL || 'http://localhost:5000/auth/github/callback';

// Step 1: Redirect user to GitHub for authentication
app.get('/auth/github', (req, res) => {
  const redirectUrl = `https://github.com/login/oauth/authorize?client_id=${CLIENT_ID}&redirect_uri=${CALLBACK_URL}&scope=repo`;
  res.redirect(redirectUrl);
});

// Step 2: GitHub redirects back with code, exchange for access token
app.get('/auth/github/callback', async (req, res) => {
  const code = req.query.code;
  try {
    const tokenRes = await axios.post(
      'https://github.com/login/oauth/access_token',
      {
        client_id: CLIENT_ID,
        client_secret: CLIENT_SECRET,
        code,
        redirect_uri: CALLBACK_URL,
      },
      { headers: { Accept: 'application/json' } }
    );
    const accessToken = tokenRes.data.access_token;
    // Redirect to frontend with token in URL
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
    res.redirect(`${frontendUrl}/?access_token=${accessToken}`);
  } catch (err) {
    res.status(500).json({ error: 'GitHub OAuth failed', details: err.message });
  }
});

// 2. List user repos (real)
// Pass ?access_token=... as a query param (in production, use session/cookie)
app.get('/api/repos', async (req, res) => {
  const accessToken = req.query.access_token;
  if (!accessToken) return res.status(401).json({ error: 'Missing access_token' });
  try {
    const ghRes = await axios.get('https://api.github.com/user/repos', {
      headers: { Authorization: `token ${accessToken}` },
    });
    // Return only id and name for brevity
    const repos = ghRes.data.map(r => ({ id: r.id, name: r.name }));
    res.json(repos);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch repos', details: err.message });
  }
});

// 3. List files in a repo (real, root only for demo)
// Pass ?access_token=... as a query param
app.get('/api/repos/:repo/files', async (req, res) => {
  const accessToken = req.query.access_token;
  const repo = req.params.repo;
  if (!accessToken) return res.status(401).json({ error: 'Missing access_token' });
  try {
    // For demo, only list files in root directory
    const ghRes = await axios.get(`https://api.github.com/repos/${process.env.GITHUB_USER || 'YOUR_GITHUB_USER'}/${repo}/contents/`, {
      headers: { Authorization: `token ${accessToken}` },
    });
    // Only return files (not directories)
    const files = ghRes.data.filter(f => f.type === 'file').map(f => ({ path: f.path }));
    res.json(files);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch files', details: err.message });
  }
});

// 4. Generate test case summaries (AI powered)
app.post('/api/test-summaries', async (req, res) => {
  // req.body.files: array of file paths
  const { files } = req.body;
  if (!openai) {
    return res.status(500).json({ error: 'OpenAI API key not set' });
  }
  try {
    const prompt = `Given the following code file paths: ${files.join(", ")}, suggest a list of 2-4 high-level test case summaries (title and description) that would be useful for automated testing. Return as a JSON array.`;
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: "You are an expert software test engineer." },
        { role: "user", content: prompt }
      ],
      max_tokens: 300,
      temperature: 0.6
    });
    // Try to parse the response as JSON
    let summaries = [];
    try {
      const text = completion.choices[0].message.content;
      summaries = JSON.parse(text);
    } catch (e) {
      summaries = [{ title: "AI Error", description: "Could not parse AI response." }];
    }
    res.json(summaries);
  } catch (err) {
    res.status(500).json({ error: 'Failed to generate test summaries', details: err.message });
  }
});

// 5. Generate test code for a summary (AI powered)
app.post('/api/generate-test', async (req, res) => {
  // req.body.summary: summary object
  const { summary } = req.body;
  if (!openai) {
    return res.status(500).json({ error: 'OpenAI API key not set' });
  }
  try {
    const prompt = `Write a complete Jest test case in JavaScript for the following test summary: Title: ${summary.title}. Description: ${summary.description}. Return only the code.`;
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: "You are an expert software test engineer." },
        { role: "user", content: prompt }
      ],
      max_tokens: 300,
      temperature: 0.5
    });
    const code = completion.choices[0].message.content;
    res.json({ code });
  } catch (err) {
    res.status(500).json({ error: 'Failed to generate test code', details: err.message });
  }
});

// 6. (Bonus) Create PR with generated test code (placeholder)
app.post('/api/create-pr', (req, res) => {
  // TODO: Use GitHub API to create PR
  res.json({ message: 'PR creation not implemented yet.' });
});

app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});
