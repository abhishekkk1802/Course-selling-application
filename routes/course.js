const { Router } = require('express');
const { CourseModel } = require('../db');  

const courseRouter = Router();

courseRouter.get('/purchase', (req, res) => {
    res.json({
        message: "course purchased"
    })
})

courseRouter.get('/preview', (req, res) => {
    res.send("Hello Gangwar");
});

module.exports = {
    courseRouter
};