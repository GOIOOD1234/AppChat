const jwt = require("jsonwebtoken")
const express = require("express");
const router = express.Router();
const User = require("../models/user");

const generateTokenAndSetCookie = (userID,res) =>{
    const token = jwt.sign({userID},"e489(E(#$4ew489fvr48cu8r",{expiresIn:'15d'})
    res.cookie("jwt",token,{maxAge: 15 * 24 * 60 * 1000,httpOlny:true})



}

const protectRoute = async (req,res,next)=>{
    try{
        const token = req.cookies.jwt;
        if(!token){
            return res.status(401).json({error:"Error no ther cookie"})
        }
        const decoded = jwt.verify(token,"e489(E(#$4ew489fvr48cu8r")
        if(!decoded){
            return res.status(401).json({error:"Error no ther decoded"})
        }
        const user = await User.findById(decoded.userID).select("-password")
        if(!user){
            return res.status(401).json({error:"user not fund"})

        }
        req.user = user
        next()

    }catch(error){
        console.log("Error no ther cookie " + error.message)
        res.status(500).json({error:"errort"})
    }
}


module.exports = {generateTokenAndSetCookie,protectRoute};
