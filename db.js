const mongoose = require("mongoose");
const { string, email } = require("zod");
const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;

const User = new Schema({
    username : String,
    email : {type : String, unique : true},
    password : String,
});

const Admin = new Schema({
    username : String,
    email : {type : String, unique : true},
    password : String,
});

const Course = new Schema({
    title : String,
    price : Number,
    description : String,
    imageUrl : String,
    creatorId : ObjectId
});

const Purchase = new Schema({
    userId : ObjectId,
    courseId : ObjectId
});


const UserModel = mongoose.model("users", User);
const CourseModel = mongoose.model("courses", Course);
const AdminModel = mongoose.model("admins", Admin);
const PurchaseModel = mongoose.model("purchases", Purchase);

module.exports = {
    UserModel,
    AdminModel,
    CourseModel,
    PurchaseModel
};