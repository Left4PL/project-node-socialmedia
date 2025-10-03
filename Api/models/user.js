const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const validator = require('validator');

const Schema = mongoose.Schema;

const userSchema = new Schema({
    first_name: {
        type: String,
        required: true,
    },
    last_name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
    },
    password: {
        type: String,
        required: true,
    },
    residence: {
        type: String,
        required: true,
    },
    employment: String,
    birthday: {
        type: String,
        required: true,
    },
    avatar: String,
    status: String,
    hobbies: 
        [
            { hobby: { type: Object } }
        ],
    resetToken: String,
    resetTokenExpiration: Date,
})

// static signup method
userSchema.statics.signup = async function( 
    first_name,
    last_name, 
    email, 
    password, 
    residence,
    employment,
    birthday,
    avatar,
    status,
    hobbies ) {

    // validation
    if (!email || !password)
    {
        throw Error('All fields must be filled')
    }
    if (!validator.isEmail(email))
    {
        throw Error('This is not a email')
    }
    if (!validator.isStrongPassword(password))
    {
        throw Error('Password is not strong enough')
    }

    const exists = await this.findOne({ email })

    if(exists) {
        throw Error('Account with this email is already existing')
    }

    const salt = await bcrypt.genSalt(10)
    const hash = await bcrypt.hash(password, salt)

    const user = await this.create({
        first_name,
        last_name,
        email,
        password: hash,
        residence,
        employment,
        birthday,
        avatar,
        status,
        hobbies
    })

    return user
}

// static login method
userSchema.statics.login = async function( email, password ) {
    
    // validation
    if (!email || !password)
    {
        throw Error('All fields must be filled')
    }
    
    const user = await this.findOne({ email })

    if(!user) {
        throw Error('User with that email does not exist')
    }

    const match = await bcrypt.compare(password, user.password)

    if(!match) 
    {
        throw Error('Incorrect password')
    }

    return user
}

// static resetpwd method
userSchema.statics.forgotpwd = async function( email ) {
    
    const user = await this.findOne( email )
    // validation
    if(!user)
        {
            throw Error('No account was found with that email')
        }
}

userSchema.statics.setNewPassword = async function ( password ) {
    const salt = bcrypt.genSalt(10).toString('hex');
    this.password = bcrypt.hash(password, salt)
}

module.exports = mongoose.model('User', userSchema);