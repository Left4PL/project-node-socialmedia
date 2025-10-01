const express = require('express');
const authCon = require('../controllers/auth');

const router = express.Router();

router.post('/signup', authCon.signupUser);

module.exports = router;