const express = require('express');
const mongoose = require('mongoose');

const { userRouter }  = require("./routes/user");
const { courseRouter } = require("./routes/course");
const { adminRouter } = require('./routes/admin');


const app = express();

app.use("/user", userRouter);
app.use("/admin", adminRouter);
app.use("/course",courseRouter);

async function main(){
    await mongoose.connect('mongodb+srv://gangwar:gangwar@cluster0.aa0tmpd.mongodb.net/udemy-app');
}
main();
app.listen(3000);

