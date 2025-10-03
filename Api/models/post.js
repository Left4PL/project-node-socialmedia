const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const postSchema = new Schema({
    title: String,
    content: String,
    attachment_img: String,
    user_id: {
        type: String,
        required: true
    },
    author: { 
        type: Object, 
        required: true 
    },
    likes: {
        type: Number,
        default: 0
    }
}, { timestamps: true })

module.exports = mongoose.model('Post', postSchema);