const jwt = require("jsonwebtoken");
const JWT_SECRET_ADMIN = process.env.JWT_SECRET_ADMIN;

function adminAuth(req, res, next){
    const token = req.headers.authorization;
    const decodedData = jwt.verify(token, JWT_SECRET_ADMIN);
    if(decodedData){
        req.id = decodedData.id;
        next();
    }
    else{
        res.status(403).json({
            message: "Pls Signin/Signup !"
        })
    }
}

module.exports = {
    adminAuth,
    JWT_SECRET_ADMIN
};