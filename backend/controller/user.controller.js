import User from "../model/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const register=async(req,res)=>{
   try {
    // let image_filename = `${req.file.filename}`;
    const image_filename = req.file ? req.file.filename : null;

    const{name,email,password}=req.body;
    if(!name||!email||!password){
       return res.status(404).json({message:"fill the data"})
    }
    const exist=await User.findOne({email});
    if(exist){
       return res.status(409).json({message:"user already exist",success:false});
    }

    const salt=await bcrypt.genSalt(10);
    const hashedPassword=await bcrypt.hash(password,salt);
    console.log(hashedPassword);

    const  user=new   User({
        name:name,
        email:email,
        password:hashedPassword,
        image:image_filename,
    })
     const data=await user.save();
   return res.status(200).json({message:"Signup successfully 🎉", success: true,data})
   } catch (error)
   {
   return res.status(500).json({message:"Internal server error"})
   }
}

export const login=async(req,res)=>{
    try {
        const{email,password}=req.body;
        if(!email||!password){
           return res.status(400).send({message:"fill the data"})
        }
        const exist=await User.findOne({email})
        if(!exist) {
           return res.status(404).send({message:"please not register",success:false})
        }
        const isMatch=await bcrypt.compare(password,exist.password);

        if(!isMatch){
           return res.status(401).send({message:"Invalid password",success:false})
        }
        const token=jwt.sign({id:exist._id},process.env.JWT_SECRET,{expiresIn:"1d"});
       return res.status(200).send({message:"Login successfully",success:true,token,exist})
    } catch (error) {
      return res.status(500).send({message:"Internal server error"})
        
    }
}
