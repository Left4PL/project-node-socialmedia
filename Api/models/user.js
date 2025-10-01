const mongoose = require('mongoose');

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
        ]
})

module.exports = mongoose.model('User', userSchema);