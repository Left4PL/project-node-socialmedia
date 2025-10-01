const mongoose = require('mongoose');
const fs = require('fs');
const User = require('../models/user');

exports.signupUser = (req, res, next) => {
    User.find({ email: req.body.email })
    .exec()
    .then(user => {
        if(user.length >= 1) {
            return res.status(409).json({
                message: 'User with this email already exists'
            })
        }
        else {
            let image = req.body.image;
            if(req.file)
            {
                image = req.file.path;
            }
            const profile = new User({
                _id: new mongoose.Types.ObjectId(),
                first_name: req.body.first_name,
                last_name: req.body.last_name,
                email: req.body.email,
                password: req.body.password,
                avatar: image,
                residence: req.body.residence,
                employment: req.body.employment,
                birthday: req.body.birthday,
            });
            profile.save()
                .then(result => {
                    console.log(result);
                    res.status(201).json({
                        message: 'User account has been successfully created'
                    });
                })
                .catch(err => {
                    console.log(err);
                    res.status(500).json({
                        error: err
                    })
                })
        }
    })
}

exports.UpdateUserData = (req, res, next) => {
    const id = req.params.userId;
    const updateData = {};
    for (const ops of req.body) {
        updateData[ops.propName] = ops.value;
    }
    User.updateMany({ _id: id }, { $set: updateData })
    .exec()
    .then(result => {
        res.status(200).json({
            message: 'User data has been updated',
        })
    })
    .catch(err => {
        console.log(err);
        res.status(500).json({
            error: err
        });
    });
}