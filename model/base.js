const mongoose=require("mongoose");

const itemSchema=new mongoose.Schema({
    itemName:{type:String,required:true},
    description:{type:String,required:true},
    location:{type:String,required:true},
    status:{type:String,enum:["lost","found"],required:true},
    contactInfo:{type:String,required:true},
    postedBy:{type:String,required:true},
    createdAt:{type:Date,default:Date.now},
})


const Item=mongoose.model("Item",itemSchema);
module.exports=Item;