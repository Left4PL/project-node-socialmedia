const express = require('express');
const postCon = require('../controllers/posts');

const router = express.Router();

router.get('/posts', postCon.getPosts);

router.get('/:userId', postCon.getUserInfo);

module.exports = router;