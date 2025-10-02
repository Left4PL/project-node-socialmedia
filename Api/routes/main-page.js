const express = require('express');
const pageCon = require('../controllers/main-page');

const router = express.Router();

router.get('/posts', pageCon.getPosts);

router.get('/', pageCon.getAllUsers);

router.get('/:id', pageCon.getUserInfo);

module.exports = router;