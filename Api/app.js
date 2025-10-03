// Enabling environmental variables
require('dotenv').config()

// Installing packages
const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const morgan = require('morgan');
const mongoose = require('mongoose');
const multer = require('multer');
// const csrf = require('csurf');

// Enabling packages
const app = express();

app.set('view engine','ejs');
app.set('views', 'views')

// CSRF
// const csrfProtection = csrf();

// Saving images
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

app.use(multer({storage: fileStorage, fileFilter: fileFilter}).single('image'));
app.use('/img', express.static(path.join(__dirname, 'img')))

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.json())
app.use(express.static('public'));
app.use(morgan('dev'));
// app.use(csrfProtection);

// CORS Handler
app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header(
        "Access-Control-Allow-Headers",
        "Origin, X-Requested-With, Content-Type, Accept, Authorization"
    );
    if (req.method === "OPTIONS") {
        res.header("Access-Control-Allow-Methods", "PUT, POST, PATCH, DELETE, GET");
        return res.status(200).json({});
    }
    next();
});


// Routes
const mainpageRoutes = require('./routes/main-page');  
const userRoutes = require('./routes/user');  
const postRoutes = require('./routes/posts');

app.use('/api/home', mainpageRoutes);
app.use('/api/user', userRoutes);
app.use('/api/posts', postRoutes);

// MongoDB connection and starting a server
mongoose.connect(process.env.MONGO_URI)
    .then(result => {
        app.listen(process.env.PORT, () => {
            console.log('Succcessfully established connection with db - listening to port', process.env.PORT)
        })
    })
    .catch((error) => {
        console.log(error)
    })