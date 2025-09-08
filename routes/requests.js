const express=require("express");
const {handlePostRequests}=require("../controllers/requests")
const Item= require("../model/base");
const router = express.Router();


router.post("/",handlePostRequests);

router.get("/",(req,res)=>{
    res.render("new");
})

module.exports=router;