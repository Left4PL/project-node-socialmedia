const express = require('express')
const postCon = require('../controllers/posts')
const requireAuth = require('../middleware/requireAuth')

const router = express.Router();

router.use(requireAuth)

router.get('/', postCon.getPosts);

router.post('/create', postCon.CreatePost);

module.exports = router