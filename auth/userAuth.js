const jwt = require("jsonwebtoken");
const JWT_SECRET_USER = process.env.JWT_SECRET_USER;

function userAuth(req, res, next){
    const token = req.headers.authorization;
    const decodedData = jwt.verify(token, JWT_SECRET_USER);
    if(decodedData){
        req.id = decodedData.id;
        next();
    }
    else{
        res.status(403).json({
            message: "Pls Signin/Signup !"
        });
    }
}

module.exports = {
    userAuth,
    JWT_SECRET_USER
};