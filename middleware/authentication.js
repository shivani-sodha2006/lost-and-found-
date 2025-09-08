const { validate } = require("../model/user");
const {validateToken}=require("../service/authentication");


function checkForAuthenticationCookie(cookieName){
  return(req,res,next)=>{
    const tokenCookieValue=req.cookies[cookieName];
    if(!tokenCookieValue){
       return next();
    }
    try{
      
        const userPayLoad=validateToken( tokenCookieValue);
        console.log("Decoded user:", userPayLoad); 
        req.user=userPayLoad;

    }catch(error){
      console.log("Token invalid:", error.message);
      req.user = null;   
    }
     return next();
  }
}

module.exports={checkForAuthenticationCookie};