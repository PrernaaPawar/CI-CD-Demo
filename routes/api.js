const express = require('express');
const router = express.Router();
const sysController = require('../controllers/sysController');

router.get('/stats', sysController.getSystemStats);
module.exports = router;

