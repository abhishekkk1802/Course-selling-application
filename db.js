// mongodb+srv://gangwar:gangwar@cluster0.aa0tmpd.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;

const UserSchema = new Schema({
    email: {type: String,unique: true},
    password: String,
    firstName: String,
    lastName: String
});

const AdminSchema = new Schema({
    email: {type: String,unique: true},
    password: String,
    firstName: String,
    lastName: String
});

const CourseSchema = new Schema({
   title: String,
   description: String,
   price: Number,
   creatorId: ObjectId
});

const PurchaseSchema = new Schema({
    courseId: ObjectId,
    userId: ObjectId
});


const UserModel = mongoose.model('User', UserSchema);
const AdminModel = mongoose.model('Admin', AdminSchema);
const CourseModel = mongoose.model('Course', CourseSchema);
const PurchaseModel = mongoose.model('Purchase', PurchaseSchema);

module.exports = {
    UserModel,
    AdminModel,
    CourseModel,
    PurchaseModel
}


