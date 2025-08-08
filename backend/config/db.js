const mongoose  = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const connectDB = async () => {
    try{
        mongoose.connect(process.env.MONGODB_URI);
        console.log("[*] MongoDB Connected")
    }catch(error){
        console.log("[*] MongoDB Connection Error",error)
    }
}


module.exports = connectDB;