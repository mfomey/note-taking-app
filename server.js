const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT = 3000;

const noteRouter = require('./routers/noteRouter');
const authRouter = require('./routers/authRouter');

const session = require('express-session');
const passport = require('passport');

app.use(express.json());

const loggedInMiddleware = (req, res, next) => {
    if (req.user) {
        next();
    } else {
        res.redirect('/app/login.html');
    }
}

app.use(session({
    secret: 'xXdxlJCnlYt0P4g0',
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false,
        maxAge: 1000 * 60 * 60 * 24 // 1 day
    }
}));

app.use(passport.session());


mongoose.connect('mongodb://localhost:27017/note-taking-app')
    .then(() => {
        console.log('Connected to MongoDB');
    }).catch(err => {
        console.error('Failed to connect to MongoDB', err);
    });

app.use('/app', express.static('public'));

app.use('/auth', authRouter);

app.use('/', loggedInMiddleware, noteRouter);

app.use((err, req, res, next) => {
    console.error(err);
    res.status(res.status ?? 500).send(err.message || 'Internal server error occurred.');
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});