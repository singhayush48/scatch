const express=require('express');
const router=express.Router();
const userModel=require("../models/usermodel");
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");
const { genrateToken }=require("../utils/genrateToken");
const {registerUser,loginUser,logOut}=require("../controller/authController");
router.get("/",(req,res)=>{
    res.send("hey");
});

router.post("/register",registerUser);
router.post("/login",loginUser);
router.get("/logout",logOut);

module.exports=router;