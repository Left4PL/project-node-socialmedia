const mongoose = require('mongoose');
const User = require('../models/user');

exports.signupUser = async (req, res, next) => {
    const {
        first_name,
        last_name,
        email,
        password,
        residence,
        employment,
        birthday,
        status,
        hobbies
     } = req.body
     
     let image = req.body.image;
     if(req.file)
     {
         image = req.file.path;
     }
     try {
        const user = await User.signup(
            first_name,
            last_name,
            email,
            password,
            residence,
            employment,  
            birthday,
            image,
            status,
            hobbies
        )
        
        res.status(200).json({ email, user })
     }
     catch (error) {
        res.status(400).json({ error: error.message })
     }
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