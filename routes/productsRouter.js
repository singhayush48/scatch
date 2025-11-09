const express=require('express');
const router=express.Router();
const session = require("express-session");
const upload=require("../config/multer-config");
const productModel=require("../models/productmodel")
const {isLoggedin}=require("../middlewares/isLoggedin");
const usermodel = require('../models/usermodel');
router.post("/create",upload.single("image"),async (req,res)=>{

 try{
    let {image,name,price,discount,bgcolor,panelcolor,textcolor}=req.body
    let product=await productModel.create({
    image:req.file.buffer,
    name,
    price,
    discount,
    bgcolor,
    panelcolor,
    textcolor
});
req.flash("success","product created succesfully");
res.redirect("/owners/admin");
 }catch(err){
    res.send(err.message);
 }
   
});

router.get("/cart/:productid",isLoggedin,async(req,res)=>{
   let user=await usermodel.findOne({email:req.user.email});
   user.cart.push(req.params.productid);
   req.flash("success","added to cart succesfully");
   await user.save();
   res.redirect("/shop");

});
module.exports=router;