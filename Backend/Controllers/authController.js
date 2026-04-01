import User from "../models/UserModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
export const signup =async(req,res)=>{
    try{
        const {Fullname,email,password,date,role}=req.body;
        const exist=await User.findOne({email});
        if(exist){
            return res.json({message:"User already exists!!!"});
        }
        const hashed= await bcrypt.hash(password,10);
        const user= await User.create({
            Fullname,
            email,
            password:hashed,
            date,
            role
        });
        res.status(201).json({
            message:"user registere!!",
            user
        });
    }
        catch(error){
            res.json({message:error.message});
        }
    
}
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }

 const token = jwt.sign(
      { id: user._id, role: user.role },
      "secret",
        );

    res.json({
      message: "Login successful",
      token,
      user
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
export const getProfile=async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");
  res.json(user);
};