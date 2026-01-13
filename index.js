const express = require("express");
require("dotenv").config();
const app = express();

const mongoose = require("mongoose");
const { UserModel, AdminModel, CourseModel, PurchaseModel } = require("./db");
const { userAuth, JWT_SECRET_USER } = require("./auth/userAuth");
const { adminAuth, JWT_SECRET_ADMIN } = require("./auth/adminAuth");

app.use(express.json());

const { userRouter } = require("./routes/userRouter");
const { courseRouter } = require("./routes/courseRouter");
const { adminRouter } = require("./routes/adminRouter");

app.use("/user", userRouter);
app.use("/course", courseRouter);
app.use("/admin", adminRouter);

async function main(){
    await mongoose.connect(process.env.MONGO_URL);
    app.listen(3000, () => {
        console.log("Server is Running on port 3000");
    });
}
main();

// Instead of restarting the server again and again using node "index.js", what we do is 
// First install nodemon using "npm install nodemon"
// then in package.json add a script called "dev" (You can name it anything) and add its value as "nodemon index.js"
// Then run the comman "npm run dev"
// After this the server will start and whenever we make any changes the server restarts automatically 

// We use different JWT_SECRET to sign the jwt's for admin and user as while signing the jwt we are using the id field and suppose the id field of a user and an admin is the same and we use the same secret to generate a jwt for them then the user can also access the admin routes with the jwt he has recieved as it will be verified and we won't even get to know 

// All the secret things like mongoDB url, JWT secrets etc. that we should not push on github should be defined in the .env file and then specify the .env file in the .gitignore file so that git will not push it to github and it is not visible locally 
// But if someone else wants to use our project codebase then they should know that what all things were present in the .env file so we create a .env.example file which is pushed to github. it contains the basic structure of the .env file and not our secret things like mongoDB url or JWT secrets etc