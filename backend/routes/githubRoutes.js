// backend/routes/githubRoutes.js

const express = require('express');
const router = express.Router();
const githubController = require('../controllers/githubController');

router.get('/repos', githubController.getUserRepos);

module.exports = router;
