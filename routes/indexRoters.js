const express=require("express");
const { isLoggedin } = require("../middlewares/isLoggedin");
const router=express.Router();
const productModel=require("../models/productmodel");
const usermodel = require("../models/usermodel");

router.get("/",(req,res)=>{
    let error=req.flash("error");
 res.render("index",{error});
});


router.get("/shop",isLoggedin,async (req,res)=>{
try {
    // fetch all products
    const products = await productModel.find();
    // res.send(products);
    // console.log(products);
    let success=req.flash("success");
    // render shop view with full product details
    res.render("shop", { products,user:req.user,success});
  } catch (err) {
    console.error("GET /shop error:", err);
    res.status(500).send("Server error");
  }
});


router.get("/cart",isLoggedin,async(req,res)=>{
  let user=await usermodel.findOne({email:req.user.email}).populate("cart");
  console.log(user.cart);
 res.render("cart",{carts:user.cart});
});

module.exports= router;