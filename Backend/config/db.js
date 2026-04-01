import mongoose from "mongoose";

const DBconnect=async()=>{
    try{
const database=await mongoose.connect(process.env.DB);
console.log("DB is connected!!!!")
    }
    catch(error){
        console.log("ERROR",error);
    }
}
export default DBconnect;