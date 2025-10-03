const User = require('../models/user');
const Post = require('../models/post');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const nodemailer = require('nodemailer');
const fs = require('fs');
const handlebars = require('handlebars');
const ejs = require('ejs');
const path = require('path');
const bcrypt = require('bcrypt');

const transporter = nodemailer.createTransport({
    host: "sandbox.smtp.mailtrap.io",
    port: 2525,
    auth: {
      user: process.env.MAILTRAP_LOGIN,
      pass: process.env.MAILTRAP_PWD
    }
  });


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

exports.UpdateUserData = async (req, res, next) => {
    const id = req.params.userId;
    const updateData = {};
    for (const ops of req.body) {
        // if(ops.propName === 'password') {
        //     let pwd;
        //     pwd = await User.setNewPassword(ops.value);
        //     updateData[ops.propName] = pwd;
        // }
        // else {
            updateData[ops.propName] = ops.value;
        // }
    }
    User.updateOne({ _id: id }, { $set: updateData })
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

exports.ForgotPassword = async (req, res, next) => {
    try {
        crypto.randomBytes(32, async ( err,buffer ) => {
            if(err)
            {
                console.log(err);
            }
            const token = buffer.toString('hex');
            const user = await User.findOne({ email: req.body.email })
            if(!user)
            {
                // const error = new Error('No account was found under that email');
                // error.statusCode = 404;
                // throw error;
                res.status(404).json({ error: 'No account was found with that email' })
            }
            user.resetToken = token;
            user.resetTokenExpiration = Date.now() + 3600000;
            await user.save();

            // Creating html template using ejs
            
            const __dirname = path.resolve();
            const filePath = path.join(__dirname, '../api/views/reset.ejs');
            const source = fs.readFileSync(filePath, 'utf-8').toString();
            const template = ejs.compile(source);
            const replacements = {
                token: token
            }
            const htmlToSend = template(replacements);

            const reset = {
                to: req.body.email,
                from: 'Social-media@node-complete.com',
                subject: 'Password reset',
                html: htmlToSend
            }
            const info = await transporter.sendMail(reset, function (error, res) {
                if (error) {    
                    console.log(error);
                }
            })
            next();
            res.status(200).json({ message: 'Reset password reset request has been sent successfully'});
        })
    }
    catch (error) {
        res.status(500).json({ error: error.message })
    }
}

exports.ResetPassword = async (req, res, next) => {}