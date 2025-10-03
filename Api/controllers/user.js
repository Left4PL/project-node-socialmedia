const User = require('../models/user');
const Post = require('../models/post');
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

        res.status(200).json({ user, token })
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

exports.CreatePost = async (req, res, next) => {
    const { title, content, attachment_img } = req.body

    let emptyFields = []

    if(!title) {
        emptyFields.push('title')
    }
    if(!content) {
        emptyFields.push('content')
    }
    if(emptyFields.length > 0) {
        return res.status(400).json({error: 'You cannot create empty post'})
    }
    
    // if( title.length > 0 || content.length > 0)
    // {
    //     return res.status(400).json({error: 'You cannot create empty post'})
    // }

    try {
        const user_id = req.user._id
        const post = await Post.create({title, content, attachment_img, user_id})
        res.status(200).json(post)
    }
    catch (error) {
        res.status(400).json({ error: error.message })
    }
}