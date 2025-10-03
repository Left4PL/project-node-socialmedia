const express = require('express');
const userCon = require('../controllers/user');

const router = express.Router();

router.post('/signup', userCon.signupUser);

router.post('/login', userCon.loginUser);

router.patch('/update/:userId', userCon.UpdateUserData);

router.post('/reset', userCon.ForgotPassword);

module.exports = router;