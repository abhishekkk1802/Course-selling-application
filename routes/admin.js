const { Router } = require('express');
const { AdminModel } = require('../db');

const adminRouter = Router();


adminRouter.post('/signup', (req, res) => {
    res.send("Hello Gangwar post signup");
});

adminRouter.post('/signin', (req, res) => {
    res.send("Hello Gangwar post signin");
});

adminRouter.post('/', (req, res) => {
    res.send("Hello Gangwar get purchases");
});

adminRouter.put('/', (req, res) => {
    res.send("Hello Gangwar get purchases");
});

adminRouter.get('/bulk', (req, res) => {
    res.send("Hello Gangwar get purchases");
});


module.exports = { 
    adminRouter 
};