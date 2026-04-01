import mongoose from "mongoose";
const userSchema=new mongoose.Schema({
Fullname:{
    type:String,
    required:true
},
email:{
    type:String,
    required:true,
    unique:true
},
password:{
    type:String,
    required:true
},
date:{
    type:Date,
    default:Date.now,
    required:true
},
role:{
    type:String,
    enum:["Admin","Employee"],
    default:"Employee"
}
})
export default mongoose.model("User",userSchema);