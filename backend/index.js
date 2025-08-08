const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
const PORT = process.env.PORT || 8000;
const connectDB = require("./config/db");
connectDB();

const userRouter = require("./routes/user.routes")
const tokenRouter = require("./routes/token.routes")


app.use("/api",userRouter);
app.use("/api",tokenRouter)

app.listen(PORT,()=>{
   console.log(`Server Started at ${PORT}`)
})