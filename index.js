const express=require('express');
const app=express();
const mongoose = require("mongoose");
const Item= require("./model/base");
const handleRquestRouter=require("./routes/requests");
const path = require("path");
const {checkForAuthenticationCookie}=require("./middleware/authentication");
const cookiePaser=require("cookie-parser");
const userRoute = require("./routes/user");


app.use(express.json()); 
app.use(express.urlencoded({extended:true}));


//to let it know that we are using ejs.....
app.set("view engine","ejs");
app.set("views",path.resolve("./views"));

//for cookies..........
app.use(cookiePaser());
app.use(checkForAuthenticationCookie("token"));


app.use((req, res, next) => {
  res.locals.user = req.user;  // now 'user' is available in all templates
  next();
});

//user will available no need to pass it 
app.use((req, res, next) => {
  res.locals.user = req.user; 
  next();
});

app.use("/new",handleRquestRouter);

app.get("/", async (req, res) => {
  const items = await Item.find();
  res.render("home",{items,user: req.user});
});

app.use("/user", userRoute);

app.listen(5000, () => console.log("Server running on port 5000"));


mongoose.connect("mongodb://127.0.0.1:27017/lostandfound").then(() => console.log("MongoDB connected!"))
.catch(err => console.log(err));
