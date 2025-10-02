const User = require('../models/user');
const Post = require('../models/post');

exports.getUserInfo = (req, res, next) => {
    const { id } = req.params
        User.findById(id)
        .populate('hobbies')
        .exec()
        .then(docs => {
            console.log(docs);
        if(docs) {
            res.status(200).json({
                userInfo: docs
            });
        }
        else {
            res.status(404)
            .json({ message: 'Could not find a user with provided ID'});
        }
        })
        .catch(err => {
            console.log(err);
            res.status(500).json({
                error: err
            });
        })
}

exports.getAllUsers = (req, res, next) => {
    User.find()
        .exec()
        .then(docs => {
        
        if(docs)
        {
            res.status(200).json({
                userInfo: docs
            });
        }
        else
        {
            res.status(404)
            .json({ message: 'no list of user found'})
        }
        })
        .catch(err => {
            console.log(err);
            res.status(500).json({
                error: err
            });
        })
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