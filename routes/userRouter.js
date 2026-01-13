const { Router } = require("express");
const userRouter = Router();
const { UserModel, PurchaseModel } = require("../db");

const jwt = require("jsonwebtoken");
const express = require("express");
userRouter.use(express.json());
const bcrypt = require("bcrypt");
const { z } = require("zod");
const { userAuth, JWT_SECRET_USER } = require("../auth/userAuth");

userRouter.post("/signup", async (req, res) => {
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
        await UserModel.create({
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

userRouter.post("/signin", async (req, res) => {
    const email = req.body.email;
    const password = req.body.password;
    
    const user = await UserModel.findOne({
        email: email
    });

    if(user){
        const passwordMatch = await bcrypt.compare(password, user.password);
        if(passwordMatch){
            const token = jwt.sign({
                id: user._id
            }, JWT_SECRET_USER);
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

userRouter.get("/courses", userAuth, async (req, res) => {
    const userId = req.id;
    const courses = await PurchaseModel.find({
        userId : userId
    }).populate("courseId");
    if(courses.length === 0){
        res.json({
            message: "You have not purchased any courses yet"
        });
    }
    else{
        res.json({
            message: "Your courses are as follows : ",
            courses: courses
        });
    }
});

module.exports = {
    userRouter
};