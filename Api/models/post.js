const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const postSchema = new Schema({
    title: String,
    content: String,
    attachment_img: String,
    likes: {
        type: Number,
        default: 0
    },
    author: {
        userId: {
            type: Schema.Types.ObjectId,
            rel: 'User',
        },
        avatar: {
            type: String,
            required: true,
        },
        first_name: {
            type: String,
            required: true,
        },
        last_name: {
            type: String,
            required: true,
        },
    }
})

module.exports = mongoose.model('Post', postSchema);