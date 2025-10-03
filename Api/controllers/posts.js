const Post = require('../models/post');
const User = require('../models/user')
const mongoose = require('mongoose')

exports.CreatePost = async (req, res, next) => {
    const { title, content, author } = req.body

    let attachment_img = req.body.image;
    if(req.file) 
    {
        attachment_img = req.file.path;
    }

    let emptyFields = []

    if(!title) {
        emptyFields.push('title')
    }
    if(!content) {
        emptyFields.push('content')
    }
    if(emptyFields.length > 1) {
        return res.status(400).json({error: 'You cannot create empty post', emptyFields})
    }
    
    // if( title.length > 0 || content.length > 0)
    // {
    //     return res.status(400).json({error: 'You cannot create empty post'})
    // }

    try {
        const user_id = req.user._id;
        const post = await Post.create({title, content, attachment_img, user_id, author})
        res.status(200).json(post)
    }   
    catch (error) {
        res.status(400).json({ error: error.message })
    }
}

exports.getPosts = (req, res, next) => {
    Post.find()
    .exec()
    .then(docs => {
        res.status(200).json({
            count: docs.length,
            posts: docs
        });
    })
    .catch(err => {
        res.status(500).json({
            error: err
        });
    });
}