const mongoose = require("mongoose");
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
    creatorId : {
        type: Schema.Types.ObjectId,
        ref: "admins",
        required: true
    }
});

const Purchase = new Schema({
    userId : {
        type: Schema.Types.ObjectId,
        ref: "users",
        required: true
    },
    courseId : {
        type: Schema.Types.ObjectId,
        ref: "courses",
        required: true
    }
});


const UserModel = mongoose.model("users", User);
const AdminModel = mongoose.model("admins", Admin);
const CourseModel = mongoose.model("courses", Course);
const PurchaseModel = mongoose.model("purchases", Purchase);

module.exports = {
    UserModel,
    AdminModel,
    CourseModel,
    PurchaseModel
};