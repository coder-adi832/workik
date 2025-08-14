const express = require('express');
const router = express.Router();
const testSummaryController = require('../controllers/testSummaryController');

// POST /api/test-summary/:name
router.post('/:name', testSummaryController.getTestSummary);

module.exports = router;
