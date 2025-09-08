const {Router}=require("express");
const User=require("../model/user");
const router=Router();
const Item=require("../model/base");

router.get("/signin",(req,res)=>{
   return res.render("signin",{ user: req.user });
});

router.post("/signin", async(req,res)=>{
   const {email,password} =req.body;
  try {
   const token= await User.matchPassword(email,password);

   return res.cookie("token",token).redirect("/");
  } catch (error) {
    return res.render("signin",{
      error:"incorrect email  or password!",
    });
  }
})


router.get("/signup",(req,res)=>{
    return res.render("signup",{ user: req.user });
})

router.post("/signup",async(req,res)=>{
   const {fullName ,email,password} =req.body;
   await User.create({
    fullName,
    email,
    password,
   });
   return res.redirect("/");
});


router.get("/logout",(req,res)=>{
  res.clearCookie("token").redirect("/");
});


router.get("/post",async(req,res)=>
  {
     const items = await Item.find({ postedBy: req.user._id });
     return res.render("post",{items ,user: req.user});

  })

router.delete("/post/:id", async (req, res) => {
  const deletedPost = await Item.findOneAndDelete({
    _id: req.params.id,
    postedBy: req.user._id,  
  });
  res.redirect("/user/post");  
});

module.exports=router;