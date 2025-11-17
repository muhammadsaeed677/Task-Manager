const jwt =require('jsonwebtoken');
const User= require('../models/user');
const mongoose = require('mongoose');


//protect middleware

const protect = async (req, res, next) => {
    try {
        let token;
        if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
            token = req.headers.authorization.split(' ')[1];

            console.log("Token found in header:", token);
            console.log("Verifying token with secret:", process.env.JWT_SECRET);


            //verify token
               console.log("🔄 Attempting to verify token...");
                const decoded = jwt.verify(token, process.env.JWT_SECRET);
                console.log("✅ Token verified successfully!");
                console.log("🔍 Decoded token:", decoded);
                console.log("Searching for user with ID:", decoded.id);
            //get user from the token
            req.user = await User.findById(decoded.id).select('-password');
            console.log("User found:", req.user);
            //req.user=decoded;
            next();
        }
        
    } catch (error) {
        res.status(401).json({ message: 'Not authorized, token failed' });
        
    }
}

//middleware for only admin access

const adminonly = (req, res, next) => {
    if (req.user && req.user.role === 'admin'  ) {
        next();
    }
    else {
        res.status(403).json({ message: 'Access denied, admin only' });
    }
};
module.exports={protect,adminonly};