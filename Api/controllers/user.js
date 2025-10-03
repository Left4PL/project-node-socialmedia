const User = require('../models/user');
const jwt = require('jsonwebtoken');

const createToken = ( _id ) => {
    return jwt.sign({ _id }, process.env.SECRET, { expiresIn: '3d' })
}

exports.loginUser = async (req, res, next) => {
    const { email, password } = req.body

    try {
        const user = await User.login( email, password )

        // create a token
        const token = createToken(user._id)

        res.status(200).json({ message: 'You have been logged in succcessfully', email, token })
    } catch (error) {
        res.status(400).json({ error: error.message })
    }

}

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
        
        const token = createToken(user._id)

        res.status(200).json({ email, token })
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