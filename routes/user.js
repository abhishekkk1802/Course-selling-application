const { Router } = require("express");
const { UserModel } = require('../db');

const userRouter = Router();

userRouter.post("/signup", (req, res) => {
    res.send({
        message: "Hello Gangwar post signup"
    })
});

userRouter.post("/signin", (req, res) => {
  res.send("Hello Gangwar post signin");
});

userRouter.get("/purchases", (req, res) => {
  res.send("Hello Gangwar get purchases");
});

module.exports = {
  userRouter,
};
