const express = require('express');
const pageCon = require('../Api/controllers/posts');

const router = express.Router();

router.get('/posts', pageCon.getPosts);

router.get('/:userId', pageCon.getUserInfo);

module.exports = router;