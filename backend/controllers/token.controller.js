const Token = require("../models/token.models");
const User = require('../models/user.models');
const dotenv = require("dotenv");
dotenv.config();
const bcrypt = require("bcryptjs");
const generateSecure64BitToken = require("../config/generate_token");
const sendMail = require("../config/mailer");

const forgot_password = async (req,res) => {
    try{
        const token64Bit = generateSecure64BitToken();
        const user = await User.findOne({email:req.body.email})
        if(user){
            const token = new Token({
                userId:user._id,
                token:token64Bit,
                expiresAt:Date.now() + 300000
            })
            await token.save();
            sendMail(token64Bit,user.email)
        }           
        return res.status(200).json({message:"Check your email, a password reset link has been sent to your email"})
    }catch(error){
        return res.status(500).json({message:error.message})
    }
}

const reset_password = async (req,res) => {
    try{
        const token64Bit = req.params.token;
        const password = req.body.password;
        const tokenData = await Token.findOne({token:token64Bit})
        if(!tokenData){
            return res.status(400).json({message:"Invalid token"})
        }
        const user = await User.findById(tokenData.userId)
        if(!user){
            return res.status(400).json({message:"User not found"})
        }
        if(tokenData.expiresAt < Date.now()){
            return res.status(400).json({message:"Token expired"})
        }
        const genSalt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password,genSalt)
        user.password = hashedPassword
        await user.save()
        await tokenData.deleteOne()
        return res.status(200).json({message:"Password reset successfully"})
    }catch(error){
        return res.status(500).json({message:error.message})
    }
}
    
module.exports = { forgot_password, reset_password }