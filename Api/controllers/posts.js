const User = require('../models/user');

exports.getMainPage = (req, res, next) => {
        User.findById('634fe3b9a83d1c5307ad87f1')
        .populate('hobbies')
        .exec()
        .then(docs => {
            console.log(docs);
            res.status(200).json(docs);
        })
        .catch(err => {
            console.log(err);
            res.status(500).json({
                error: err
            });
        })
}