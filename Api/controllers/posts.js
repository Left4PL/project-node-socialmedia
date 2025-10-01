const User = require('../models/user');
const Post = require('../models/post');
exports.getUserInfo = (req, res, next) => {
    const id = req.params.userid;
        User.findById(id)
        .populate('hobbies')
        .exec()
        .then(docs => {
            console.log(docs);
        if(docs) {
            res.status(200).json({
                userInfo: docs,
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
exports.getPosts = (req, res, next) => {
        Post.find()
        .exec()
        .then(docs => {
            const response = {
                post: docs.map(doc => {
                    return {
                        title: doc.title,
                        content: doc.content,
                        attachment_img: doc.attachment_img,
                        likes: doc.likes,
                        author: {
                            userId: doc.userId,
                            avatar: doc.avatar,
                            first_name: doc.first_name,
                            last_name: doc.last_name
                        }
                    }
                })
            };
            res.status(200).json(response);
        })
        .catch(err => {
            res.status(500).json({
                error: err
            });
        });
}