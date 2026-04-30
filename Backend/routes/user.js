const express = require("express");
const router = express.Router();
const User = require("../models/user");
const mongoose = require("mongoose");
const bcryptjs = require("bcryptjs")
const generateToken = require("../utils/generateToken")


router.get("/login",async(req,res)=>{
    try{
        const{userName,password} = req.body;
        if (!userName || !password) {
        return res.status(400).json({ message: "Missing username or password in query." });
    }
        const user = await User.findOne({userName})
        const isPasswordCorrect = await bcryptjs.compare(password,user?.password || "")
        if(!user || !isPasswordCorrect){
            console.error("Error login user:", error.message);
            res.status(500).json({ success: false, message: "Server error" });
        }
        generateToken.generateTokenAndSetCookie(user._id,res)
         res.status(200).json({ success: true, data: user });
    }catch (error){
         console.error("In login user:", error.message);
        res.status(500).json({ success: false, message: "Server error" });
    }
})

router.get("/logout",async(req,res)=>{
    try{
       res.cookie("jwt","",{maxAge:0})
          res.status(200).json({ success: true });
    }catch (error){
         console.error("In login user:", error.message);
        res.status(500).json({ success: false, message: "Server error" });
    }
})




router.post("/sinUp", async (req, res) => {
    const { fullName, userName, password,confirmPassword, gender, } = req.body;

    if (password != confirmPassword) {
        return res.status(400).json({ success: false, message: "Password don't match" });
    }

    const user = await User.findOne({userName})
    if(user){
        return res.status(400).json({message:"UserName already exists"})
    }

    //
    const  salt = await bcryptjs.genSalt(10)
    const hashedPassword = await bcryptjs.hash(password,salt)

    //https://avatar-placeholder.iran.liara.run/
   const boyProfilPic = `https://avatar.iran.liara.run/public/boy?username=${userName}`
   const grilProfilPic = `https://avatar.iran.liara.run/public/girl?username=${userName}`

    const newUser = new User({
        fullName,
        userName,
        password:hashedPassword,
        gender,
        profilpic:gender == "male"? boyProfilPic:grilProfilPic

    })
    try {
         generateToken.generateTokenAndSetCookie(newUser._id,res)
        await newUser.save();
        res.status(201).json({ success: true, data: newUser });
    } catch (error) {
        console.error("Error creating user:", error.message);
        res.status(500).json({ success: false, message: "Server error" });
    }
});




module.exports = router;
