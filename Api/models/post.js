const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const postSchema = new Schema({
    title: String,
    content: String,
    attachment_img: String,
    likes: {
        type: Number,
        default: 0
    }
})

module.exports = mongoose.model('Post', postSchema);