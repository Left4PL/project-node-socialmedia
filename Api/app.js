// Enabling environmental variables
require('dotenv').config()

// Installing packages
const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const morgan = require('morgan');
const mongoose = require('mongoose');
const multer = require('multer');

// Enabling packages
const app = express();

const fileStorage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, './public/img');
    },
    filename: (req, file, cb) => {
        cb(null, new Date().toISOString().replace(/:/g, '-') + '-' + file.originalname);
    }
})

const fileFilter = (req, file, cb) => {
    if (
        file.mimetype === 'image/jpeg' ||
        file.mimetype === 'image/jpg' ||
        file.mimetype === 'image/png'
    )
    {
        cb(null, true);
    }
    else
    {
        cb(null, false);
    }
}

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(multer({storage: fileStorage, fileFilter: fileFilter}).single('image'));
app.use('/img', express.static(path.join(__dirname, 'img')))

app.use(express.static('public'));
app.use(morgan('dev'));

// Routes
const authRoutes = require('./routes/auth');  
const postRoutes = require('./routes/posts');  
const error404 = require('./controllers/404');

app.use(authRoutes);
app.use(postRoutes);

app.use(error404.PageNotFound);


mongoose.connect(process.env.MONGO_URI)
    .then(result => {
        app.listen(3000);
    })