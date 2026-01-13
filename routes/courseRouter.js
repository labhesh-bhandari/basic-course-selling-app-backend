const { Router } = require("express");
const courseRouter = Router();
const { CourseModel, PurchaseModel } = require("../db");
const { userAuth, JWT_SECRET_USER } = require("../auth/userAuth");

courseRouter.get("/preview", async (req, res) => {
    const courses = await CourseModel.find();
    res.json({
        message: "Courses available are : ",
        courses: courses
    });
});

courseRouter.post("/purchase", userAuth, async (req, res) => {
    const userId = req.id;
    const courseId = req.body.courseId;
    let errorThrown = false;
    try{
        await PurchaseModel.create({
            userId: userId, 
            courseId: courseId
        });
    }catch(e){
        res.status(403).json({
            message: "Purchase Failed. Pls try again !"
        });
        errorThrown = true;
    }
    if(!errorThrown){
        res.json({
            message: "Purchase Succesful !"
        });
    }
});

module.exports = {
    courseRouter
};