const User = require("../models/user.models")
const bcrypt = require('bcryptjs')
const dotenv = require('dotenv')
dotenv.config()
const jwt = require('jsonwebtoken')

const signup = async (req,res)=>{

    try{
    const { first_name, last_name, email, password } = req.body;

    if(!first_name || !last_name || !email || !password){
        return res.status(400).json({message:"All fields are required"})
    }
    
    const user = await User.findOne({email})
    if(user){
        return res.status(400).json({message:"User already exists"})
    }
    
    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password,salt)
    const newUser = new User({
        first_name,
        last_name,
        email,
        password:hashedPassword
    })
    await newUser.save();

    const userResponse = newUser.toObject();
    delete userResponse.password;

    const token = jwt.sign({id:newUser._id},process.env.JWT_SECRET,{expiresIn:"1h"})
    return res.status(201).json({message:"User created successfully",user:userResponse,token})
    
    }catch(error){
        return res.status(500).json({message:error.message})
    }
}

const signin = async (req,res) => {
    try{
        const {email,password} = req.body;

        if(!email || !password){
            return res.status(400).json({message:"All fields are required"})
        }

        const user = await User.findOne({email})
        if(!user){
            return res.status(400).json({message:"User not found"})
        }

        const isMatch = await bcrypt.compare(password,user.password)
        if(!isMatch){
            return res.status(400).json({message:"Invalid credentials"})
        }

        const userResponse = user.toObject();
        delete userResponse.password;

        const token = jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:"1h"})
        return res.status(200).json({message:"User signed in successfully",user:userResponse,token})    
    }catch(error){
        return res.status(500).json({message:error.message})
    }
}

module.exports = {signup,signin}
