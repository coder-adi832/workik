const express = require('express');
const router = express.Router();
const repoContentController = require('../controllers/repoContentController');


router.get('/:name/contents', repoContentController.getRepoContent);
router.get('/:name/file', repoContentController.getFileContent);

module.exports = router;
