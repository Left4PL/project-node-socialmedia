const express = require('express');
const userCon = require('../controllers/user');

const router = express.Router();

router.post('/signup', userCon.signupUser);

router.patch('/:userId', userCon.UpdateUserData);

module.exports = router;