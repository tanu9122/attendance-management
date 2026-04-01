import express from "express";
import dotenv from "dotenv";
import DBconnect from "./config/db.js";
import router from "./routes/authRoutes.js"
import attendRoute from "./routes/attendRoutes.js"
import leaveRoute from "./routes/leaveRoutes.js"
import cors from "cors";


dotenv.config();
// const port= process.env.port||4000;

const app=express();
app.use(cors());
app.use(express.json());
DBconnect();
app.get("/",(req,res)=>{
    res.json("hillll");
})
const port=4000;
app.use("/api/auth",router);
app.use("/api/attendance",attendRoute);
app.use("/api/leave",leaveRoute);
app.listen(port,()=>{
    console.log(`server is running on ${port}`)
})