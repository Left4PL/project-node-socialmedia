const express = require('express');
const authCon = require('../controllers/auth');

const router = express.Router();

router.post('/signup', authCon.signupUser);

router.patch('/:userId', authCon.UpdateUserData);

module.exports = router;