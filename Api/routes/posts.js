const express = require('express');
const postCon = require('../controllers/posts');

const router = express.Router();

router.get('/:userid', postCon.getUserInfo);

router.get('/posts', postCon.getPosts);

module.exports = router;