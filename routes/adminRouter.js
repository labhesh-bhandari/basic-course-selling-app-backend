const Router = require("express");
const adminRouter = Router();
const { AdminModel, CourseModel } = require("../db"); 

const jwt = require("jsonwebtoken");
const express = require("express");
adminRouter.use(express.json());
const bcrypt = require("bcrypt");
const { z } = require("zod");
const { adminAuth, JWT_SECRET_ADMIN } = require("../auth/adminAuth");

adminRouter.post("/signup", async (req, res) => {
    const requiredBody = z.object({
        username : z.string({
            message: "Username must be a string !"
        }),
        email: z.email({
            message: "Enter a Valid Email !"
        }),
        password: z.string().min(8).max(25).regex(/[A-Z]/, "Password Must contain atleast one Uppercase Letter").regex(/[a-z]/, "Password Must contain atleast one Lowercase Letter").regex(/[0-9]/, "Password Must contain atleast one Numeric Value").regex(/[!@#$%&*?]/, "Password Must contain atleast one Special Character")
    })
    const parsedData = requiredBody.safeParse(req.body)
    if(!parsedData.success){
        res.json({
            message: "Incorrect Format !",
            error: parsedData.error
        });
        return;
    }
    const username = req.body.username;
    const email = req.body.email;
    const password = req.body.password;
    
    let saltRounds = 5
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    let errorThrown = false;
    try{
        await AdminModel.create({
            username: username,
            email: email,
            password: hashedPassword
        });
    }catch(e){
        res.status(403).json({
            message: "You are already signed-up. Pls sign-in"
        });
        errorThrown = true;
    }
    if(!errorThrown){
        res.json({
            message : "You are signed-up !"
        });
    }
});

adminRouter.post("/signin", async (req, res) => {
    const email = req.body.email;
    const password = req.body.password;
    
    const admin = await AdminModel.findOne({
        email: email
    });

    if(admin){
        const passwordMatch = await bcrypt.compare(password, admin.password);
        if(passwordMatch){
            const token = jwt.sign({
                id: admin._id
            }, JWT_SECRET_ADMIN);
            res.json({
                message: "you are signed-in",
                token: token
            });
            return;
        }
        else{
            res.status(403).json({
                message: "Password Incorrect !"
            });
            return;
        }
    }
    else{
        res.status(403).json({
            message: "You need to signup first"
        });
        return;
    }
});

adminRouter.post("/create-course", adminAuth, async (req, res) => {
    const { title, price, description, imageUrl } = req.body;
    const creatorId = req.id;
    let errorThrown = false;
    try{
        await CourseModel.create({
            title,
            price, 
            description,
            imageUrl,
            creatorId
        });
    }catch(e){
        res.status(403).json({
            message: "Course could not be created. Pls try again !"
        });
        errorThrown = true;
    }
    if(!errorThrown){
        res.json({
            message: "Course has been created successfully"
        });
    }
});

adminRouter.put("/edit-course", adminAuth, async (req, res) => {
    const creatorId = req.id;
    const title = req.body.title
    const updatedPrice = req.body.updatedPrice;
    const updatedDescription = req.body.updatedDescription;
    await CourseModel.updateOne(
        {creatorId: creatorId, title: title},
        {$set: {price: updatedPrice, description: updatedDescription}}
    );
    res.json({
        message: "Course has been updated successfully !"
    });
});

adminRouter.get("/get-courses", adminAuth, async (req, res) => {
    const creatorId = req.id;
    const courses = await CourseModel.find({
        creatorId: creatorId
    });
    if(courses.length === 0){
        res.json({
            message: "No courses have been created by you !"
        });
    }
    else{
        res.json({
            message: "Courses created by you are as follows : ",
            courses: courses
        });
    }
});

module.exports = {
    adminRouter
};
